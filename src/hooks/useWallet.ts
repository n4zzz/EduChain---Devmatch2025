import { useState, useEffect, useCallback } from 'react'
import { ethers } from 'ethers'

interface WalletState {
  address: string | null
  isConnected: boolean
  isConnecting: boolean
  balance: string | null
  chainId: number | null
  error: string | null
}

declare global {
  interface Window {
    ethereum?: any
  }
}

export const useWallet = () => {
  const [walletState, setWalletState] = useState<WalletState>({
    address: null,
    isConnected: false,
    isConnecting: false,
    balance: null,
    chainId: null,
    error: null
  })

  const clearWalletCache = useCallback(() => {
    // Clear any cached wallet data from localStorage
    localStorage.removeItem('walletConnected')
    localStorage.removeItem('lastConnectedAddress')
    localStorage.removeItem('walletBalance')
    localStorage.removeItem('walletChainId')
    
    // Reset wallet state
    setWalletState({
      address: null,
      isConnected: false,
      isConnecting: false,
      balance: null,
      chainId: null,
      error: null
    })
  }, [])

  // Retry function with exponential backoff
  const retryWithBackoff = async (fn: () => Promise<any>, maxRetries = 3, baseDelay = 1000) => {
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        return await fn()
      } catch (error: any) {
        // Check if it's a circuit breaker error
        if (error.code === -32603 && error.data?.cause?.isBrokenCircuitError) {
          if (attempt === maxRetries - 1) {
            throw new Error('MetaMask is temporarily unavailable. Please try again in a few moments.')
          }
          
          // Wait with exponential backoff
          const delay = baseDelay * Math.pow(2, attempt)
          console.log(`Circuit breaker detected, retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})`)
          await new Promise(resolve => setTimeout(resolve, delay))
          continue
        }
        
        // For other errors, throw immediately
        throw error
      }
    }
  }

  // Safe balance fetching with fallback
  const getSafeBalance = async (provider: ethers.BrowserProvider, address: string): Promise<string> => {
    try {
      const balance = await retryWithBackoff(async () => {
        return await provider.getBalance(address)
      })
      return ethers.formatEther(balance)
    } catch (error) {
      console.warn('Could not fetch balance:', error)
      return '0.0000' // Return fallback balance
    }
  }

  // Safe network fetching with fallback
  const getSafeNetwork = async (provider: ethers.BrowserProvider): Promise<number> => {
    try {
      const network = await retryWithBackoff(async () => {
        return await provider.getNetwork()
      })
      return Number(network.chainId)
    } catch (error) {
      console.warn('Could not fetch network:', error)
      return 1 // Return Ethereum mainnet as fallback
    }
  }

  const checkIfWalletIsConnected = useCallback(async () => {
    try {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' })
        const lastConnectedAddress = localStorage.getItem('lastConnectedAddress')
        
        if (accounts.length > 0) {
          const currentAddress = accounts[0]
          
          // If the current address is different from the last connected one, clear cache
          if (lastConnectedAddress && lastConnectedAddress !== currentAddress) {
            console.log('Different wallet detected, clearing cache...')
            clearWalletCache()
          }
          
          const provider = new ethers.BrowserProvider(window.ethereum)
          
          // Use safe methods that handle circuit breaker errors
          const balance = await getSafeBalance(provider, currentAddress)
          const chainId = await getSafeNetwork(provider)
          
          // Store the current address for future comparisons
          localStorage.setItem('lastConnectedAddress', currentAddress)
          
          setWalletState(prev => ({
            ...prev,
            address: currentAddress,
            isConnected: true,
            balance: balance,
            chainId: chainId,
            error: null
          }))
        } else {
          // No accounts connected, clear everything
          clearWalletCache()
        }
      }
    } catch (error: any) {
      console.error('Error checking wallet connection:', error)
      
      // Handle circuit breaker errors gracefully
      if (error.code === -32603 && error.data?.cause?.isBrokenCircuitError) {
        setWalletState(prev => ({
          ...prev,
          error: 'MetaMask is temporarily busy. Please wait a moment and try again.'
        }))
      } else {
        setWalletState(prev => ({
          ...prev,
          error: null // Don't show error for initial check
        }))
      }
    }
  }, [clearWalletCache])

  const connectWallet = async () => {
    // Clear any previous errors and cache
    setWalletState(prev => ({ ...prev, error: null, isConnecting: true }))

    // Check if MetaMask is installed
    if (!window.ethereum) {
      setWalletState(prev => ({
        ...prev,
        isConnecting: false,
        error: 'MetaMask is not installed. Please install MetaMask extension to continue.'
      }))
      return
    }

    try {
      // Force MetaMask to show account selection by requesting accounts
      const accounts = await retryWithBackoff(async () => {
        return await window.ethereum.request({
          method: 'eth_requestAccounts'
        })
      })

      if (accounts.length > 0) {
        const currentAddress = accounts[0]
        const lastConnectedAddress = localStorage.getItem('lastConnectedAddress')
        
        // If connecting to a different address, clear all cached data
        if (lastConnectedAddress && lastConnectedAddress !== currentAddress) {
          console.log('Switching to different wallet, clearing all cached data...')
          clearWalletCache()
          
          // Clear any admin session data if switching wallets
          localStorage.removeItem('adminSession')
          localStorage.removeItem('adminLoginTime')
        }

        const provider = new ethers.BrowserProvider(window.ethereum)
        
        // Use safe methods that handle circuit breaker errors
        const balance = await getSafeBalance(provider, currentAddress)
        const chainId = await getSafeNetwork(provider)

        // Store the new address
        localStorage.setItem('lastConnectedAddress', currentAddress)
        localStorage.setItem('walletConnected', 'true')

        setWalletState(prev => ({
          ...prev,
          address: currentAddress,
          isConnected: true,
          isConnecting: false,
          balance: balance,
          chainId: chainId,
          error: null
        }))

        console.log(`Connected to wallet: ${currentAddress}`)
      } else {
        setWalletState(prev => ({
          ...prev,
          isConnecting: false,
          error: 'No accounts found. Please check your MetaMask wallet.'
        }))
      }
    } catch (error: any) {
      console.error('Wallet connection error:', error)
      
      let errorMessage = 'Failed to connect wallet'
      
      if (error.code === 4001) {
        errorMessage = 'Connection rejected. Please approve the connection in MetaMask.'
      } else if (error.code === -32002) {
        errorMessage = 'Connection request pending. Please check MetaMask.'
      } else if (error.code === -32603 && error.data?.cause?.isBrokenCircuitError) {
        errorMessage = 'MetaMask is temporarily busy. Please wait a moment and try again.'
      } else if (error.message) {
        errorMessage = error.message
      }

      setWalletState(prev => ({
        ...prev,
        isConnecting: false,
        error: errorMessage
      }))
    }
  }

  const disconnectWallet = () => {
    console.log('Disconnecting wallet and clearing all cache...')
    
    // Clear all wallet-related data
    clearWalletCache()
    
    // Clear admin session data
    localStorage.removeItem('adminSession')
    localStorage.removeItem('adminLoginTime')
    
    // Clear any other app-specific cached data
    localStorage.removeItem('userVerificationData')
    
    console.log('Wallet disconnected and cache cleared')
  }

  const switchToEthereum = async () => {
    if (!window.ethereum) return

    try {
      await retryWithBackoff(async () => {
        return await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: '0x1' }] // Ethereum Mainnet
        })
      })
      
      // Clear any previous errors after successful switch
      setWalletState(prev => ({ ...prev, error: null }))
    } catch (error: any) {
      console.error('Network switch error:', error)
      
      if (error.code === 4902) {
        setWalletState(prev => ({
          ...prev,
          error: 'Please add Ethereum Mainnet to your MetaMask'
        }))
      } else if (error.code === -32603 && error.data?.cause?.isBrokenCircuitError) {
        setWalletState(prev => ({
          ...prev,
          error: 'MetaMask is temporarily busy. Please wait and try switching networks again.'
        }))
      } else {
        setWalletState(prev => ({
          ...prev,
          error: 'Failed to switch network. Please try manually in MetaMask.'
        }))
      }
    }
  }

  const clearError = () => {
    setWalletState(prev => ({ ...prev, error: null }))
  }

  const forceWalletSelection = async () => {
    if (!window.ethereum) return

    try {
      // This will force MetaMask to show the account selection dialog
      await retryWithBackoff(async () => {
        return await window.ethereum.request({
          method: 'wallet_requestPermissions',
          params: [{ eth_accounts: {} }]
        })
      })
      
      // After permission is granted, connect to the selected wallet
      await connectWallet()
    } catch (error: any) {
      console.error('Error forcing wallet selection:', error)
      
      if (error.code === -32603 && error.data?.cause?.isBrokenCircuitError) {
        setWalletState(prev => ({
          ...prev,
          error: 'MetaMask is temporarily busy. Please wait a moment and try again.'
        }))
      }
    }
  }

  // Refresh wallet data with circuit breaker handling
  const refreshWalletData = async () => {
    if (!isConnected || !address) return

    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const balance = await getSafeBalance(provider, address)
      const chainId = await getSafeNetwork(provider)

      setWalletState(prev => ({
        ...prev,
        balance,
        chainId,
        error: null
      }))
    } catch (error: any) {
      console.error('Error refreshing wallet data:', error)
      
      if (error.code === -32603 && error.data?.cause?.isBrokenCircuitError) {
        setWalletState(prev => ({
          ...prev,
          error: 'MetaMask is temporarily busy. Data will refresh automatically.'
        }))
      }
    }
  }

  useEffect(() => {
    checkIfWalletIsConnected()

    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        console.log('Accounts changed:', accounts)
        
        if (accounts.length === 0) {
          // User disconnected all accounts
          disconnectWallet()
        } else {
          // User switched to a different account
          const newAddress = accounts[0]
          const lastAddress = localStorage.getItem('lastConnectedAddress')
          
          if (lastAddress && lastAddress !== newAddress) {
            console.log('Account switched, clearing cache and reconnecting...')
            clearWalletCache()
            // Clear admin session when switching accounts
            localStorage.removeItem('adminSession')
            localStorage.removeItem('adminLoginTime')
          }
          
          checkIfWalletIsConnected()
        }
      }

      const handleChainChanged = (chainId: string) => {
        console.log('Chain changed:', chainId)
        checkIfWalletIsConnected()
      }

      const handleConnect = (connectInfo: any) => {
        console.log('Wallet connected:', connectInfo)
        checkIfWalletIsConnected()
      }

      const handleDisconnect = (error: any) => {
        console.log('Wallet disconnected:', error)
        disconnectWallet()
      }

      window.ethereum.on('accountsChanged', handleAccountsChanged)
      window.ethereum.on('chainChanged', handleChainChanged)
      window.ethereum.on('connect', handleConnect)
      window.ethereum.on('disconnect', handleDisconnect)

      return () => {
        if (window.ethereum.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged)
          window.ethereum.removeListener('chainChanged', handleChainChanged)
          window.ethereum.removeListener('connect', handleConnect)
          window.ethereum.removeListener('disconnect', handleDisconnect)
        }
      }
    }
  }, [checkIfWalletIsConnected, clearWalletCache])

  return {
    ...walletState,
    connectWallet,
    disconnectWallet,
    switchToEthereum,
    clearError,
    forceWalletSelection,
    clearWalletCache,
    refreshWalletData
  }
}
