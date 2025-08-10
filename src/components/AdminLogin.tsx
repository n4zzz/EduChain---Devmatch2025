import React, { useState, useEffect } from 'react'
import { Shield, ArrowLeft, Wallet, CheckCircle, AlertCircle, Loader, RefreshCw } from 'lucide-react'
import { useWallet } from '../hooks/useWallet'

interface AdminLoginProps {
  onLogin: (adminData: any) => void
  onBack: () => void
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onBack }) => {
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationError, setVerificationError] = useState('')
  const [isAuthorized, setIsAuthorized] = useState(false)

  const { 
    address, 
    isConnected, 
    isConnecting, 
    error: walletError, 
    connectWallet, 
    clearError,
    forceWalletSelection,
    clearWalletCache
  } = useWallet()

  // Designated admin wallet addresses - MULTI-ADMIN SUPPORT
  const ADMIN_WALLET_ADDRESSES = [
    '0xE51428848E05532E2c44F3b81dBa529AFccc742F', // Original admin
    '0x8ad742B36a4E12d4738002B17f368ebb29944C4c'  // New admin
  ]

  // Check if connected wallet is an authorized admin wallet
  useEffect(() => {
    if (isConnected && address) {
      setIsVerifying(true)
      setVerificationError('')

      // Simulate verification process
      setTimeout(() => {
        const isAuthorizedAdmin = ADMIN_WALLET_ADDRESSES.some(
          adminAddress => address.toLowerCase() === adminAddress.toLowerCase()
        )

        if (isAuthorizedAdmin) {
          setIsAuthorized(true)
          
          // Determine admin role based on address
          const adminRole = address.toLowerCase() === ADMIN_WALLET_ADDRESSES[0].toLowerCase() 
            ? 'primary_admin' 
            : 'secondary_admin'
          
          // Auto-login after successful verification
          setTimeout(() => {
            const adminData = {
              id: adminRole === 'primary_admin' ? 'ADMIN-001' : 'ADMIN-002',
              walletAddress: address,
              name: adminRole === 'primary_admin' ? 'Primary Administrator' : 'Secondary Administrator',
              email: adminRole === 'primary_admin' ? 'admin@educhain.com' : 'admin2@educhain.com',
              role: adminRole,
              permissions: ['manage_institutions', 'manage_users', 'view_analytics'],
              loginTime: new Date().toISOString(),
              authMethod: 'wallet'
            }
            console.log('🔐 Admin login successful:', {
              address: address,
              role: adminRole,
              name: adminData.name
            })
            onLogin(adminData)
          }, 1500)
        } else {
          setIsAuthorized(false)
          setVerificationError('Unauthorized wallet address. Only designated admin wallets can access this panel.')
        }
        setIsVerifying(false)
      }, 2000)
    } else {
      setIsAuthorized(false)
      setVerificationError('')
    }
  }, [isConnected, address, onLogin])

  const handleConnectWallet = () => {
    setVerificationError('')
    clearError()
    connectWallet()
  }

  const handleSwitchWallet = () => {
    setVerificationError('')
    clearError()
    forceWalletSelection()
  }

  const handleClearCacheAndConnect = () => {
    setVerificationError('')
    clearError()
    clearWalletCache()
    setTimeout(() => {
      connectWallet()
    }, 500)
  }

  const handleRetryConnection = () => {
    setVerificationError('')
    clearError()
    setTimeout(() => {
      connectWallet()
    }, 1000) // Wait a bit longer for circuit breaker to reset
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const isCircuitBreakerError = walletError?.includes('temporarily') || walletError?.includes('busy')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 font-inter">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.1) 0%, transparent 50%)`
        }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </button>

          {/* Login Card */}
          <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg">
                  <Shield className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Admin Access</h1>
              <p className="text-gray-600">Connect your authorized admin wallet</p>
            </div>

            {/* Admin Wallet Info - UPDATED FOR MULTI-ADMIN */}
            <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-4 mb-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">Authorized Admin Wallets:</h3>
              <div className="space-y-2">
                {ADMIN_WALLET_ADDRESSES.map((adminAddress, index) => (
                  <div key={adminAddress} className="text-sm text-gray-600 font-mono break-all">
                    <span className="text-xs text-gray-500 block">
                      {index === 0 ? 'Primary Admin:' : 'Secondary Admin:'}
                    </span>
                    {adminAddress}
                  </div>
                ))}
              </div>
            </div>

            {/* Wallet Connection Status */}
            <div className="space-y-4">
              {/* Error Messages */}
              {(walletError || verificationError) && (
                <div className="backdrop-blur-sm bg-red-100/50 border border-red-200/50 rounded-xl p-4">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-red-700 text-sm">
                        {verificationError || walletError}
                      </p>
                      {isCircuitBreakerError && (
                        <p className="text-red-600 text-xs mt-1">
                          This usually resolves automatically. Please wait a moment.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Wallet Not Connected */}
              {!isConnected && !isConnecting && (
                <div className="text-center space-y-4">
                  <div className="backdrop-blur-sm bg-blue-100/50 border border-blue-200/50 rounded-xl p-4">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Wallet className="h-5 w-5 text-blue-600" />
                      <span className="text-blue-800 font-medium">Wallet Required</span>
                    </div>
                    <p className="text-blue-700 text-sm">
                      Please connect your MetaMask wallet to verify admin access
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <button
                      onClick={handleConnectWallet}
                      className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                    >
                      <Wallet className="h-5 w-5" />
                      <span>Connect Admin Wallet</span>
                    </button>
                    
                    {isCircuitBreakerError && (
                      <button
                        onClick={handleRetryConnection}
                        className="w-full flex items-center justify-center space-x-2 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl text-sm hover:shadow-lg transition-all duration-200"
                      >
                        <RefreshCw className="h-4 w-4" />
                        <span>Retry Connection</span>
                      </button>
                    )}
                    
                    <button
                      onClick={handleClearCacheAndConnect}
                      className="w-full flex items-center justify-center space-x-2 py-2 backdrop-blur-sm bg-gray-500/10 border border-gray-500/20 text-gray-700 rounded-xl text-sm hover:bg-gray-500/20 transition-all duration-200"
                    >
                      <RefreshCw className="h-4 w-4" />
                      <span>Clear Cache & Connect Fresh</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Connecting */}
              {isConnecting && (
                <div className="text-center space-y-4">
                  <div className="backdrop-blur-sm bg-yellow-100/50 border border-yellow-200/50 rounded-xl p-4">
                    <div className="flex items-center justify-center space-x-2">
                      <Loader className="h-5 w-5 text-yellow-600 animate-spin" />
                      <span className="text-yellow-800 font-medium">Connecting Wallet...</span>
                    </div>
                    <p className="text-yellow-700 text-xs mt-2">
                      If this takes too long, MetaMask might be busy. Please wait.
                    </p>
                  </div>
                </div>
              )}

              {/* Connected - Verifying */}
              {isConnected && isVerifying && (
                <div className="text-center space-y-4">
                  <div className="backdrop-blur-sm bg-blue-100/50 border border-blue-200/50 rounded-xl p-4">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Loader className="h-5 w-5 text-blue-600 animate-spin" />
                      <span className="text-blue-800 font-medium">Verifying Admin Access...</span>
                    </div>
                    <p className="text-blue-700 text-sm">
                      Connected: {address && formatAddress(address)}
                    </p>
                  </div>
                </div>
              )}

              {/* Connected - Authorized */}
              {isConnected && !isVerifying && isAuthorized && (
                <div className="text-center space-y-4">
                  <div className="backdrop-blur-sm bg-green-100/50 border border-green-200/50 rounded-xl p-4">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-green-800 font-medium">Admin Access Granted</span>
                    </div>
                    <p className="text-green-700 text-sm">
                      Wallet: {address && formatAddress(address)}
                    </p>
                    <p className="text-green-600 text-xs mt-1">
                      {address?.toLowerCase() === ADMIN_WALLET_ADDRESSES[0].toLowerCase() 
                        ? 'Primary Administrator' 
                        : 'Secondary Administrator'}
                    </p>
                    <p className="text-green-600 text-xs mt-2">
                      Redirecting to admin dashboard...
                    </p>
                  </div>
                </div>
              )}

              {/* Connected - Unauthorized */}
              {isConnected && !isVerifying && !isAuthorized && verificationError && (
                <div className="text-center space-y-4">
                  <div className="backdrop-blur-sm bg-red-100/50 border border-red-200/50 rounded-xl p-4">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                      <span className="text-red-800 font-medium">Access Denied</span>
                    </div>
                    <p className="text-red-700 text-sm mb-2">
                      Connected: {address && formatAddress(address)}
                    </p>
                    <p className="text-red-600 text-xs mb-3">
                      This wallet is not authorized for admin access
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <button
                      onClick={handleSwitchWallet}
                      className="w-full flex items-center justify-center space-x-2 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                    >
                      <RefreshCw className="h-4 w-4" />
                      <span>Switch to Admin Wallet</span>
                    </button>
                    
                    <button
                      onClick={handleClearCacheAndConnect}
                      className="w-full flex items-center justify-center space-x-2 py-2 backdrop-blur-sm bg-gray-500/10 border border-gray-500/20 text-gray-700 rounded-xl text-sm hover:bg-gray-500/20 transition-all duration-200"
                    >
                      <RefreshCw className="h-4 w-4" />
                      <span>Clear Cache & Try Again</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500">
                Secure multi-admin wallet authentication with enhanced error handling
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
