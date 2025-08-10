import React from 'react'
import { Shield, Menu, X, Building, Settings, FileText } from 'lucide-react'
import { useState } from 'react'
import WalletButton from './WalletButton'

interface HeaderProps {
  onInstitutionLogin: () => void
  onWalletVerify: () => void
  onAdminLogin: () => void
  onResumeBuilder: () => void
}

const Header: React.FC<HeaderProps> = ({ onInstitutionLogin, onWalletVerify, onAdminLogin, onResumeBuilder }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative z-50">
      <div className="backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  EduChain
                </h1>
                <p className="text-xs text-gray-600">Verifiable Credentials</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#verify" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Verify
              </a>
              <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Features
              </a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                About
              </a>
              
              <WalletButton />
              
              <button
                onClick={onResumeBuilder}
                className="flex items-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium hover:bg-white/20 transition-all duration-200"
              >
                <FileText className="h-4 w-4" />
                <span>Resume Builder</span>
              </button>
              
              <button
                onClick={onInstitutionLogin}
                className="flex items-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium hover:bg-white/20 transition-all duration-200"
              >
                <Building className="h-4 w-4" />
                <span>Institution</span>
              </button>

              <button
                onClick={onAdminLogin}
                className="flex items-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium hover:bg-white/20 transition-all duration-200"
              >
                <Settings className="h-4 w-4" />
                <span>Admin</span>
              </button>
              
              <button 
                onClick={onWalletVerify}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200 backdrop-blur-sm"
              >
                Verify Identity
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg backdrop-blur-sm bg-white/10 border border-white/20"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden backdrop-blur-md bg-white/10 border-t border-white/20">
            <div className="px-4 py-4 space-y-4">
              <a href="#verify" className="block text-gray-700 hover:text-blue-600 font-medium">
                Verify
              </a>
              <a href="#features" className="block text-gray-700 hover:text-blue-600 font-medium">
                Features
              </a>
              <a href="#about" className="block text-gray-700 hover:text-blue-600 font-medium">
                About
              </a>
              
              <div className="pt-2">
                <WalletButton />
              </div>
              
              <button
                onClick={onResumeBuilder}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium"
              >
                <FileText className="h-4 w-4" />
                <span>Resume Builder</span>
              </button>
              
              <button
                onClick={onInstitutionLogin}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium"
              >
                <Building className="h-4 w-4" />
                <span>Institution Login</span>
              </button>

              <button
                onClick={onAdminLogin}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium"
              >
                <Settings className="h-4 w-4" />
                <span>Admin Login</span>
              </button>
              
              <button 
                onClick={onWalletVerify}
                className="w-full px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium"
              >
                Verify Identity
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
