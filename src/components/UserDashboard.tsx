import React from 'react'
import { User, GraduationCap, Shield, Calendar, MapPin, ExternalLink, Download, Share2, Building } from 'lucide-react'

interface UserDashboardProps {
  userData: any
  onLogout: () => void
  credentials: any[]
}

const UserDashboard: React.FC<UserDashboardProps> = ({ userData, onLogout, credentials }) => {
  // Filter credentials for the current user's wallet address
  const userCredentials = credentials.filter(cred => 
    cred.walletAddress?.toLowerCase() === userData.address?.toLowerCase()
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.1) 0%, transparent 50%)`
        }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    EduChain
                  </h1>
                  <p className="text-xs text-gray-600">Your Credential Dashboard</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-800">{userData.name}</p>
                  <p className="text-xs text-gray-600">{userData.address?.slice(0, 6)}...{userData.address?.slice(-4)}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium hover:bg-white/20 transition-all duration-200"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-xl">
              <div className="flex items-center space-x-6">
                <div className="p-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600">
                  <User className="h-12 w-12 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Welcome back, {userData.name}!
                  </h2>
                  <p className="text-gray-600 mb-4">
                    Manage your verified education credentials securely on the blockchain
                  </p>
                  <div className="flex items-center space-x-6 text-sm text-gray-700">
                    <div className="flex items-center space-x-2">
                      <GraduationCap className="h-4 w-4 text-blue-500" />
                      <span>{userCredentials.length} Credentials</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      <span>Verified Identity</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-purple-500" />
                      <span>Member since 2024</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800">{userCredentials.length}</p>
                  <p className="text-gray-600">Total Credentials</p>
                </div>
                <GraduationCap className="h-8 w-8 text-blue-500" />
              </div>
            </div>

            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800">100%</p>
                  <p className="text-gray-600">Verification Rate</p>
                </div>
                <Shield className="h-8 w-8 text-green-500" />
              </div>
            </div>

            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800">{userCredentials.length * 8}</p>
                  <p className="text-gray-600">Verifications</p>
                </div>
                <ExternalLink className="h-8 w-8 text-purple-500" />
              </div>
            </div>
          </div>

          {/* Credentials List */}
          <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl shadow-xl">
            <div className="p-6 border-b border-white/20">
              <h3 className="text-xl font-semibold text-gray-800">Your Credentials</h3>
              <p className="text-gray-600">All your verified education credentials</p>
            </div>

            <div className="p-6">
              {userCredentials.length === 0 ? (
                <div className="text-center py-12">
                  <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-600 mb-2">No Credentials Yet</h4>
                  <p className="text-gray-500">
                    Your verified education credentials will appear here once issued by institutions.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userCredentials.map((credential) => (
                    <div
                      key={credential.id}
                      className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-200"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
                              <GraduationCap className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-800">{credential.title}</h4>
                              <div className="flex items-center space-x-2 mt-1">
                                <Building className="h-3 w-3 text-gray-500" />
                                <p className="text-sm text-gray-600">{credential.institution}</p>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-700 mb-3">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>Issued: {credential.issueDate}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <GraduationCap className="h-3 w-3" />
                              <span>Graduated: {credential.graduationDate}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Shield className="h-3 w-3 text-green-500" />
                              <span className="text-green-600 font-medium">GPA: {credential.gpa}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Shield className="h-3 w-3 text-green-500" />
                              <span className="text-green-600 font-medium">Verified</span>
                            </div>
                          </div>

                          <div className="text-xs text-gray-500 font-mono bg-gray-100/20 rounded p-2">
                            <div>Credential ID: {credential.id}</div>
                            <div>Blockchain Hash: {credential.blockchainHash}</div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="Download">
                            <Download className="h-4 w-4 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="Share">
                            <Share2 className="h-4 w-4 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="View on Blockchain">
                            <ExternalLink className="h-4 w-4 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default UserDashboard
