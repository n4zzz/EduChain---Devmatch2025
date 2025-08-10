import React, { useState } from 'react'
import { Search, Upload, CheckCircle, AlertCircle, User, GraduationCap, Calendar, MapPin } from 'lucide-react'
import { credentialStorage } from '../utils/credentialStorage'

interface VerificationSectionProps {
  activeTab: 'verify' | 'issue'
  setActiveTab: (tab: 'verify' | 'issue') => void
}

const VerificationSection: React.FC<VerificationSectionProps> = ({ activeTab, setActiveTab }) => {
  const [studentId, setStudentId] = useState('')
  const [verificationResult, setVerificationResult] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleVerification = async () => {
    if (!studentId.trim()) return

    setIsLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      console.log('Searching for student ID:', studentId)
      
      // Get all credentials from storage
      const allCredentials = credentialStorage.getCredentials()
      console.log('All credentials in storage:', allCredentials)
      
      // Find credential by student ID
      const credential = allCredentials.find(cred => 
        cred.studentId.toLowerCase() === studentId.toLowerCase()
      )
      
      console.log('Found credential:', credential)
      
      let result = null
      if (credential) {
        // Convert credential to verification result format
        result = {
          name: credential.studentName,
          studentId: credential.studentId,
          institution: credential.institution,
          degree: credential.title,
          graduationDate: credential.graduationDate,
          gpa: credential.gpa,
          status: 'verified',
          issueDate: credential.issueDate,
          blockchainHash: credential.blockchainHash,
          location: 'Verified Institution',
          photo: credential.studentPhoto
        }
      } else {
        // If not found in storage, show not found
        result = { status: 'not_found' }
      }
      
      console.log('Verification result:', result)
      setVerificationResult(result)
      setIsLoading(false)
    }, 1500)
  }

  return (
    <section id="verify" className="py-20 bg-gradient-to-b from-transparent to-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Verify Education Credentials
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Enter a student ID to instantly verify authentic education credentials secured on the blockchain
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('verify')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'verify'
                  ? 'bg-white/20 text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Verify Credentials
            </button>
            <button
              onClick={() => setActiveTab('issue')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'issue'
                  ? 'bg-white/20 text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Issue Credentials
            </button>
          </div>
        </div>

        {activeTab === 'verify' && (
          <div className="max-w-4xl mx-auto">
            {/* Available Student IDs Info */}
            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Available Test Student IDs:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-4">
                  <p className="font-mono text-blue-600 font-semibold">EDU-2024-001</p>
                  <p className="text-sm text-gray-600">Sarah Johnson - Computer Science</p>
                </div>
                <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-4">
                  <p className="font-mono text-blue-600 font-semibold">EDU-2024-002</p>
                  <p className="text-sm text-gray-600">Michael Chen - Business Administration</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                💡 These are pre-loaded test credentials. Use the Institution Dashboard to add more students.
              </p>
            </div>

            {/* Search Section */}
            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-xl mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Student ID
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="Enter student ID (e.g., EDU-2024-001)"
                      className="w-full pl-10 pr-4 py-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      onKeyPress={(e) => e.key === 'Enter' && handleVerification()}
                    />
                  </div>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={handleVerification}
                    disabled={isLoading || !studentId.trim()}
                    className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Verifying...' : 'Verify'}
                  </button>
                </div>
              </div>
            </div>

            {/* Results Section */}
            {verificationResult && (
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-xl">
                {verificationResult.status === 'not_found' ? (
                  <div className="text-center py-8">
                    <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Credential Not Found
                    </h3>
                    <p className="text-gray-600 mb-4">
                      No verified credential found for student ID: <span className="font-mono font-semibold">{studentId}</span>
                    </p>
                    <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-4 max-w-md mx-auto">
                      <p className="text-sm text-gray-600">
                        <strong>Available IDs:</strong><br/>
                        • EDU-2024-001<br/>
                        • EDU-2024-002<br/>
                        • Or add new students via Institution Dashboard
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-center mb-6">
                      <CheckCircle className="h-16 w-16 text-green-500" />
                    </div>
                    
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">
                        Credential Verified ✓
                      </h3>
                      <p className="text-gray-600">
                        This credential has been verified on the blockchain
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Student Info */}
                      <div className="space-y-6">
                        <div className="flex items-center space-x-4">
                          <img
                            src={verificationResult.photo}
                            alt={verificationResult.name}
                            className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
                          />
                          <div>
                            <h4 className="text-xl font-semibold text-gray-800">
                              {verificationResult.name}
                            </h4>
                            <p className="text-gray-600">Student ID: {verificationResult.studentId}</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center space-x-3">
                            <GraduationCap className="h-5 w-5 text-blue-500" />
                            <div>
                              <p className="font-medium text-gray-800">{verificationResult.degree}</p>
                              <p className="text-sm text-gray-600">{verificationResult.institution}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <Calendar className="h-5 w-5 text-purple-500" />
                            <div>
                              <p className="font-medium text-gray-800">Graduated: {verificationResult.graduationDate}</p>
                              <p className="text-sm text-gray-600">GPA: {verificationResult.gpa}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <MapPin className="h-5 w-5 text-green-500" />
                            <div>
                              <p className="font-medium text-gray-800">{verificationResult.location}</p>
                              <p className="text-sm text-gray-600">Issued: {verificationResult.issueDate}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Blockchain Info */}
                      <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-6">
                        <h5 className="font-semibold text-gray-800 mb-4">Blockchain Verification</h5>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-gray-600">Transaction Hash</p>
                            <p className="font-mono text-sm text-gray-800 break-all">
                              {verificationResult.blockchainHash}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Network</p>
                            <p className="text-sm text-gray-800">Ethereum Mainnet</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Verification Status</p>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              ✓ Verified on Blockchain
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'issue' && (
          <div className="max-w-4xl mx-auto">
            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-xl">
              <div className="text-center py-12">
                <Upload className="h-16 w-16 text-blue-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Issue New Credentials
                </h3>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                  This feature is available for verified educational institutions. 
                  Contact our team to get your institution onboarded to issue blockchain-secured credentials.
                </p>
                <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200">
                  Contact Sales Team
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default VerificationSection
