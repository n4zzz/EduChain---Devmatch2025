import React, { useState } from 'react'
import { X, Shield, CheckCircle, AlertCircle, Loader, Copy, ExternalLink } from 'lucide-react'
import { useWallet } from '../hooks/useWallet'

interface WalletVerificationModalProps {
  isOpen: boolean
  onClose: () => void
  onVerificationComplete: (verificationData: any) => void
}

const WalletVerificationModal: React.FC<WalletVerificationModalProps> = ({
  isOpen,
  onClose,
  onVerificationComplete
}) => {
  const { address, isConnected, balance, chainId } = useWallet()
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationStep, setVerificationStep] = useState<'connect' | 'sign' | 'complete'>('connect')
  const [signature, setSignature] = useState<string | null>(null)

  // Mock verification data based on wallet address
  const mockVerificationData = {
    '0x742d35Cc6634C0532925a3b8D4C9db96590c6C87': {
      name: 'Sarah Johnson',
      studentId: 'EDU-2024-001',
      institution: 'Global University of Technology',
      degree: 'Bachelor of Science in Computer Science',
      isVerified: true,
      credentialCount: 3
    },
    '0x8ba1f109551bD432803012645Hac136c30C6C87': {
      name: 'Michael Chen',
      studentId: 'EDU-2024-002',
      institution: 'International Business Academy',
      degree: 'Master of Business Administration',
      isVerified: true,
      credentialCount: 2
    }
  }

  const handleSignMessage = async () => {
    if (!isConnected || !address) return

    setIsVerifying(true)
    setVerificationStep('sign')

    try {
      // Simulate signing process
      const message = `Verify my identity for EduChain\nAddress: ${address}\nTimestamp: ${Date.now()}`
      
      // In a real implementation, you would use ethers to sign the message
      // const provider = new ethers.BrowserProvider(window.ethereum)
      // const signer = await provider.getSigner()
      // const signature = await signer.signMessage(message)
      
      // Mock signature for demo
      await new Promise(resolve => setTimeout(resolve, 2000))
      const mockSignature = '0x' + Array(128).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('')
      
      setSignature(mockSignature)
      setVerificationStep('complete')

      // Check if this address has associated credentials
      const verificationData = mockVerificationData[address as keyof typeof mockVerificationData]
      
      setTimeout(() => {
        onVerificationComplete({
          address,
          signature: mockSignature,
          timestamp: Date.now(),
          ...verificationData
        })
        setIsVerifying(false)
      }, 1000)

    } catch (error) {
      console.error('Verification failed:', error)
      setIsVerifying(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-md backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Wallet Verification</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          {verificationStep === 'connect' && (
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <h4 className="text-xl font-semibold text-gray-800">Connect Your Wallet</h4>
                <p className="text-gray-600">
                  Connect your wallet to verify your identity and access your credentials
                </p>
              </div>

              {isConnected && address ? (
                <div className="space-y-4">
                  <div className="p-4 backdrop-blur-sm bg-green-500/10 border border-green-500/20 rounded-xl">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-green-800">Wallet Connected</span>
                    </div>
                    <div className="text-sm text-gray-700 space-y-1">
                      <div className="flex items-center justify-between">
                        <span>Address:</span>
                        <div className="flex items-center space-x-1">
                          <span className="font-mono">{address.slice(0, 6)}...{address.slice(-4)}</span>
                          <button
                            onClick={() => copyToClipboard(address)}
                            className="p-1 hover:bg-white/10 rounded"
                          >
                            <Copy className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      {balance && (
                        <div className="flex items-center justify-between">
                          <span>Balance:</span>
                          <span>{parseFloat(balance).toFixed(4)} ETH</span>
                        </div>
                      )}
                      {chainId && (
                        <div className="flex items-center justify-between">
                          <span>Network:</span>
                          <span>{chainId === 1 ? 'Ethereum' : `Chain ${chainId}`}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={handleSignMessage}
                    disabled={isVerifying}
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                  >
                    {isVerifying ? 'Verifying...' : 'Verify Identity'}
                  </button>
                </div>
              ) : (
                <div className="p-4 backdrop-blur-sm bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                  <AlertCircle className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <p className="text-yellow-800 text-sm">
                    Please connect your wallet first using the "Connect Wallet" button in the header
                  </p>
                </div>
              )}
            </div>
          )}

          {verificationStep === 'sign' && (
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <Loader className="h-12 w-12 text-blue-500 mx-auto animate-spin" />
                <h4 className="text-xl font-semibold text-gray-800">Signing Message</h4>
                <p className="text-gray-600">
                  Please sign the message in your wallet to verify your identity
                </p>
              </div>

              <div className="p-4 backdrop-blur-sm bg-blue-500/10 border border-blue-500/20 rounded-xl text-left">
                <p className="text-sm text-gray-700 font-mono">
                  Verify my identity for EduChain<br/>
                  Address: {address}<br/>
                  Timestamp: {Date.now()}
                </p>
              </div>
            </div>
          )}

          {verificationStep === 'complete' && (
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                <h4 className="text-xl font-semibold text-gray-800">Verification Complete</h4>
                <p className="text-gray-600">
                  Your wallet has been successfully verified
                </p>
              </div>

              {signature && (
                <div className="p-4 backdrop-blur-sm bg-green-500/10 border border-green-500/20 rounded-xl text-left">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Signature:</span>
                    <button
                      onClick={() => copyToClipboard(signature)}
                      className="p-1 hover:bg-white/10 rounded"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-600 font-mono break-all">
                    {signature}
                  </p>
                </div>
              )}

              <button
                onClick={onClose}
                className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
              >
                Continue to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default WalletVerificationModal
