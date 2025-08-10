import { useState, useEffect, useCallback } from 'react'
import { ethers } from 'ethers'
import { useWallet } from './useWallet'
import { getContractAddresses, isSupportedNetwork } from '../contracts/contractConfig'

// Import ABIs
import AccessControlABI from '../contracts/abis/AccessControl.json'

interface ContractInstances {
  accessControl: ethers.Contract | null
  institutionManager: ethers.Contract | null
  credentialRegistry: ethers.Contract | null
  factory: ethers.Contract | null
}

interface ContractState {
  contracts: ContractInstances
  isLoading: boolean
  error: string | null
  isDeployed: boolean
}

export const useContracts = () => {
  const { address, chainId, isConnected } = useWallet()
  
  const [contractState, setContractState] = useState<ContractState>({
    contracts: {
      accessControl: null,
      institutionManager: null,
      credentialRegistry: null,
      factory: null
    },
    isLoading: false,
    error: null,
    isDeployed: false
  })

  const initializeContracts = useCallback(async () => {
    if (!isConnected || !chainId || !window.ethereum) {
      setContractState(prev => ({
        ...prev,
        contracts: {
          accessControl: null,
          institutionManager: null,
          credentialRegistry: null,
          factory: null
        },
        isDeployed: false,
        error: null
      }))
      return
    }

    setContractState(prev => ({ ...prev, isLoading: true, error: null }))

    try {
      // Check if network is supported
      if (!isSupportedNetwork(chainId)) {
        throw new Error(`Unsupported network. Chain ID: ${chainId}`)
      }

      // Get contract addresses for current network
      const addresses = getContractAddresses(chainId)
      if (!addresses) {
        throw new Error('Contract addresses not found for current network')
      }

      // Check if contracts are deployed
      const isDeployed = Object.values(addresses).every(addr => addr !== '')
      if (!isDeployed) {
        setContractState(prev => ({
          ...prev,
          isLoading: false,
          isDeployed: false,
          error: 'Contracts not deployed on this network. Please deploy contracts first.'
        }))
        return
      }

      // Create provider and signer
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()

      // Initialize contract instances
      const accessControl = new ethers.Contract(
        addresses.AccessControl,
        AccessControlABI,
        signer
      )

      // Note: You'll need to add the other ABIs and initialize other contracts
      // For now, we'll just initialize AccessControl as an example

      setContractState(prev => ({
        ...prev,
        contracts: {
          accessControl,
          institutionManager: null, // TODO: Initialize with proper ABI
          credentialRegistry: null, // TODO: Initialize with proper ABI
          factory: null // TODO: Initialize with proper ABI
        },
        isLoading: false,
        isDeployed: true,
        error: null
      }))

    } catch (error: any) {
      console.error('Error initializing contracts:', error)
      setContractState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to initialize contracts'
      }))
    }
  }, [isConnected, chainId])

  // Contract interaction methods
  const checkAdminRole = useCallback(async (userAddress: string): Promise<boolean> => {
    try {
      if (!contractState.contracts.accessControl) return false
      
      return await contractState.contracts.accessControl.isAdmin(userAddress)
    } catch (error) {
      console.error('Error checking admin role:', error)
      return false
    }
  }, [contractState.contracts.accessControl])

  const checkInstitutionRole = useCallback(async (userAddress: string): Promise<boolean> => {
    try {
      if (!contractState.contracts.accessControl) return false
      
      return await contractState.contracts.accessControl.isInstitution(userAddress)
    } catch (error) {
      console.error('Error checking institution role:', error)
      return false
    }
  }, [contractState.contracts.accessControl])

  const grantRole = useCallback(async (role: string, userAddress: string) => {
    try {
      if (!contractState.contracts.accessControl) {
        throw new Error('AccessControl contract not initialized')
      }

      const tx = await contractState.contracts.accessControl.grantRole(role, userAddress)
      await tx.wait()
      
      return tx
    } catch (error: any) {
      console.error('Error granting role:', error)
      throw error
    }
  }, [contractState.contracts.accessControl])

  // Initialize contracts when wallet connects or network changes
  useEffect(() => {
    initializeContracts()
  }, [initializeContracts])

  return {
    ...contractState,
    initializeContracts,
    checkAdminRole,
    checkInstitutionRole,
    grantRole,
    // Network info
    chainId,
    isConnected,
    address
  }
}

// Hook for contract deployment status
export const useContractDeployment = () => {
  const { chainId } = useWallet()
  
  const [deploymentStatus, setDeploymentStatus] = useState({
    isDeployed: false,
    isSupported: false,
    networkName: '',
    addresses: null as any
  })

  useEffect(() => {
    if (!chainId) {
      setDeploymentStatus({
        isDeployed: false,
        isSupported: false,
        networkName: '',
        addresses: null
      })
      return
    }

    const isSupported = isSupportedNetwork(chainId)
    const addresses = getContractAddresses(chainId)
    const isDeployed = addresses ? Object.values(addresses).every(addr => addr !== '') : false
    
    // Get network name
    const networkConfigs = {
      31337: 'Localhost',
      11155111: 'Sepolia',
      80001: 'Mumbai',
      1: 'Mainnet'
    }
    
    const networkName = networkConfigs[chainId as keyof typeof networkConfigs] || 'Unknown'

    setDeploymentStatus({
      isDeployed,
      isSupported,
      networkName,
      addresses
    })
  }, [chainId])

  return deploymentStatus
}
