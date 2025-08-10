import React from 'react'
import { Wallet, LogOut, AlertCircle, Loader, X, RefreshCw } from 'lucide-react'
import { useWallet } from '../hooks/useWallet'

const WalletButton: React.FC = () => {
  const { 
    address, 
    isConnected, 
    isConnecting, 
    balance, 
    chainId, 
    error, 
    connectWallet, 
    disconnectWallet,
    switchToEthereum,
    clearError,
    forceWalletSelection,
    refreshWalletData
  } = useWallet()

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const getNetworkName = (id: number) => {
    switch (id) {
      case 1: return 'Ethereum'
      case 5: return 'Goerli'
      case 11155111: return 'Sepolia'
      case 137: return 'Polygon'
      default: return `Chain ${id}`
    }
  }

  const handleRetryConnection = () => {
    clearError()
    connectWallet()
  }

  if (error) {
    return (
      <div className="flex items-center space-x-2 px-4 py-2 backdrop-blur-sm bg-red-500/10 border border-red-500/20 text-red-700 rounded-lg max-w-xs">
        <AlertCircle className="h-4 w-4 flex-shrink-0" />
        <span className="text-sm font-medium truncate">{error}</span>
        <div className="flex items-center space-x-1">
          {error.includes('temporarily') && (
            <button
              onClick={handleRetryConnection}
              className="p-1 hover:bg-red-500/10 rounded transition-colors flex-shrink-0"
              title="Retry Connection"
            >
              <RefreshCw className="h-3 w-3" />
            </button>
          )}
          <button
            onClick={clearError}
            className="p-1 hover:bg-red-500/10 rounded transition-colors flex-shrink-0"
            title="Clear Error"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    )
  }

  if (isConnecting) {
    return (
      <button
        disabled
        className="flex items-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium"
      >
        <Loader className="h-4 w-4 animate-spin" />
        <span>Connecting...</span>
      </button>
    )
  }

  if (isConnected && address) {
    return (
      <div className="flex items-center space-x-2">
        {chainId && chainId !== 1 && (
          <button
            onClick={switchToEthereum}
            className="px-3 py-1 text-xs backdrop-blur-sm bg-yellow-500/10 border border-yellow-500/20 text-yellow-700 rounded-lg hover:bg-yellow-500/20 transition-all duration-200"
          >
            Switch to Ethereum
          </button>
        )}
        
        <div className="flex items-center space-x-3 px-4 py-2 backdrop-blur-sm bg-green-500/10 border border-green-500/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <div className="text-sm">
              <div className="font-medium text-gray-800">{formatAddress(address)}</div>
              <div className="text-xs text-gray-600">
                {balance && `${parseFloat(balance).toFixed(4)} ETH`}
                {chainId && ` • ${getNetworkName(chainId)}`}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <button
              onClick={refreshWalletData}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className="h-4 w-4 text-gray-600" />
            </button>
            
            <button
              onClick={forceWalletSelection}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="Switch Wallet"
            >
              <Wallet className="h-4 w-4 text-gray-600" />
            </button>
            
            <button
              onClick={disconnectWallet}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="Disconnect Wallet"
            >
              <LogOut className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={connectWallet}
        className="flex items-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium hover:bg-white/20 transition-all duration-200"
      >
        <Wallet className="h-4 w-4" />
        <span>Connect Wallet</span>
      </button>
      
      <button
        onClick={forceWalletSelection}
        className="px-3 py-2 backdrop-blur-sm bg-blue-500/10 border border-blue-500/20 text-blue-700 rounded-lg text-sm hover:bg-blue-500/20 transition-all duration-200"
        title="Choose Different Wallet"
      >
        <RefreshCw className="h-4 w-4" />
      </button>
    </div>
  )
}

export default WalletButton
