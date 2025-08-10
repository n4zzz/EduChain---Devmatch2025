import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import VerificationSection from './components/VerificationSection'
import FeaturesSection from './components/FeaturesSection'
import StatsSection from './components/StatsSection'
import Footer from './components/Footer'
import InstitutionLogin from './components/InstitutionLogin'
import InstitutionDashboard from './components/InstitutionDashboard'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import WalletVerificationModal from './components/WalletVerificationModal'
import UserDashboard from './components/UserDashboard'
import ResumeBuilder from './components/ResumeBuilder'
import { credentialStorage, type Credential } from './utils/credentialStorage'

function App() {
  const [activeTab, setActiveTab] = useState<'verify' | 'issue'>('verify')
  const [currentView, setCurrentView] = useState<'home' | 'institution-login' | 'institution-dashboard' | 'admin-login' | 'admin-dashboard' | 'user-dashboard' | 'resume-builder'>('home')
  const [institutionData, setInstitutionData] = useState<any>(null)
  const [adminData, setAdminData] = useState<any>(null)
  const [userData, setUserData] = useState<any>(null)
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false)
  const [credentials, setCredentials] = useState<Credential[]>([])

  // Load credentials from localStorage on app start
  useEffect(() => {
    const loadedCredentials = credentialStorage.getCredentials()
    setCredentials(loadedCredentials)
  }, [])

  const handleInstitutionLogin = (data: any) => {
    setInstitutionData(data)
    setCurrentView('institution-dashboard')
  }

  const handleAdminLogin = (data: any) => {
    setAdminData(data)
    setCurrentView('admin-dashboard')
  }

  const handleWalletVerification = (data: any) => {
    setUserData(data)
    setIsWalletModalOpen(false)
    setCurrentView('user-dashboard')
  }

  const handleLogout = () => {
    setInstitutionData(null)
    setAdminData(null)
    setUserData(null)
    setCurrentView('home')
  }

  const handleCredentialIssued = (newCredential: Credential) => {
    // Add to persistent storage
    credentialStorage.addCredential(newCredential)
    
    // Update local state
    setCredentials(prev => [...prev, newCredential])
  }

  const handleStartVerification = () => {
    // Ensure we're on the verify tab and scroll to verification section
    setActiveTab('verify')
    
    // Small delay to ensure tab change is processed
    setTimeout(() => {
      const verificationSection = document.getElementById('verify')
      if (verificationSection) {
        verificationSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        })
        
        // Focus on the search input after scrolling
        setTimeout(() => {
          const searchInput = document.querySelector('#verify input[type="text"]') as HTMLInputElement
          if (searchInput) {
            searchInput.focus()
          }
        }, 800)
      }
    }, 100)
  }

  if (currentView === 'institution-login') {
    return <InstitutionLogin onLogin={handleInstitutionLogin} onBack={() => setCurrentView('home')} />
  }

  if (currentView === 'institution-dashboard') {
    return (
      <InstitutionDashboard 
        institutionData={institutionData} 
        onLogout={handleLogout}
        onCredentialIssued={handleCredentialIssued}
      />
    )
  }

  if (currentView === 'admin-login') {
    return <AdminLogin onLogin={handleAdminLogin} onBack={() => setCurrentView('home')} />
  }

  if (currentView === 'admin-dashboard') {
    return (
      <AdminDashboard 
        adminData={adminData} 
        onLogout={handleLogout}
      />
    )
  }

  if (currentView === 'user-dashboard') {
    return (
      <UserDashboard 
        userData={userData} 
        onLogout={handleLogout}
        credentials={credentials}
      />
    )
  }

  if (currentView === 'resume-builder') {
    return <ResumeBuilder onBack={() => setCurrentView('home')} />
  }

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

      <div className="relative z-10">
        <Header 
          onInstitutionLogin={() => setCurrentView('institution-login')} 
          onWalletVerify={() => setIsWalletModalOpen(true)}
          onAdminLogin={() => setCurrentView('admin-login')}
          onResumeBuilder={() => setCurrentView('resume-builder')}
        />
        <Hero onStartVerification={handleStartVerification} />
        <VerificationSection activeTab={activeTab} setActiveTab={setActiveTab} />
        <FeaturesSection />
        <StatsSection />
        <Footer />
      </div>

      <WalletVerificationModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onVerificationComplete={handleWalletVerification}
      />
    </div>
  )
}

export default App
