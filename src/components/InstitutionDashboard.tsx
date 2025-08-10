import React, { useState, useEffect } from 'react'
import { 
  Building, 
  LogOut, 
  Plus, 
  Users, 
  Award, 
  Calendar,
  Search,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  User,
  GraduationCap,
  MapPin,
  Save,
  X,
  Wallet
} from 'lucide-react'
import { studentStorage, type Student } from '../utils/studentStorage'

interface InstitutionDashboardProps {
  institutionData: any
  onLogout: () => void
  onCredentialIssued: (credential: any) => void
}

const InstitutionDashboard: React.FC<InstitutionDashboardProps> = ({ institutionData, onLogout, onCredentialIssued }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'add-student'>('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [editingStudent, setEditingStudent] = useState<string | null>(null)
  const [students, setStudents] = useState<Student[]>([])

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    walletAddress: '',
    degree: '',
    graduationDate: '',
    gpa: '',
    photo: ''
  })

  // Load students from localStorage on component mount
  useEffect(() => {
    const loadedStudents = studentStorage.getStudents()
    setStudents(loadedStudents)
  }, [])

  // Wallet address validation
  const isValidWalletAddress = (address: string): boolean => {
    return /^0x[a-fA-F0-9]{40}$/.test(address)
  }

  const generateCredentialId = () => {
    return `CRED-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  const generateBlockchainHash = () => {
    return `0x${Math.random().toString(16).substr(2, 20)}`
  }

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate wallet address
    if (!isValidWalletAddress(newStudent.walletAddress)) {
      alert('Please enter a valid Ethereum wallet address (0x followed by 40 hexadecimal characters)')
      return
    }

    const studentId = studentStorage.generateStudentId()
    const newStudentData: Student = {
      ...newStudent,
      id: studentId,
      status: 'pending',
      issueDate: null,
      photo: newStudent.photo || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    }

    // Add to persistent storage
    studentStorage.addStudent(newStudentData)
    
    // Update local state
    setStudents(prev => [...prev, newStudentData])
    
    // Reset form
    setNewStudent({
      name: '',
      email: '',
      walletAddress: '',
      degree: '',
      graduationDate: '',
      gpa: '',
      photo: ''
    })
    setActiveTab('students')
  }

  const handleIssueCredential = async (studentId: string) => {
    const student = students.find(s => s.id === studentId)
    if (!student) return

    try {
      const issueDate = new Date().toISOString().split('T')[0]
      
      // Update student status in persistent storage
      studentStorage.updateStudentStatus(studentId, 'issued', issueDate)
      
      // Update local state
      setStudents(prev => prev.map(s => 
        s.id === studentId 
          ? { ...s, status: 'issued', issueDate }
          : s
      ))

      // Create credential for global store
      const newCredential = {
        id: generateCredentialId(),
        studentId: student.id,
        walletAddress: student.walletAddress,
        type: student.degree.includes('Master') ? 'Master Degree' : student.degree.includes('Bachelor') ? 'Bachelor Degree' : 'Certificate',
        title: student.degree,
        institution: institutionData.name,
        institutionLogo: institutionData.logo,
        issueDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        graduationDate: student.graduationDate,
        gpa: student.gpa,
        status: 'verified',
        blockchainHash: generateBlockchainHash(),
        studentName: student.name,
        studentEmail: student.email,
        studentPhoto: student.photo
      }

      // Add to global credential store
      onCredentialIssued(newCredential)
      
      // Show success message
      alert(`Credential successfully issued to ${student.name}'s wallet: ${student.walletAddress}\n\nCredential ID: ${newCredential.id}\nBlockchain Hash: ${newCredential.blockchainHash}`)
    } catch (error) {
      console.error('Error issuing credential:', error)
      alert('Failed to issue credential. Please try again.')
    }
  }

  const handleDeleteStudent = (studentId: string) => {
    // Remove from persistent storage
    studentStorage.deleteStudent(studentId)
    
    // Update local state
    setStudents(prev => prev.filter(student => student.id !== studentId))
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.degree.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.walletAddress.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const stats = {
    totalStudents: students.length,
    issuedCredentials: students.filter(s => s.status === 'issued').length,
    pendingCredentials: students.filter(s => s.status === 'pending').length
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
        {/* Header */}
        <header className="backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-4">
                <img
                  src={institutionData.logo}
                  alt={institutionData.name}
                  className="w-12 h-12 rounded-xl object-cover border-2 border-white/30"
                />
                <div>
                  <h1 className="text-xl font-bold text-gray-800">{institutionData.name}</h1>
                  <p className="text-sm text-gray-600">{institutionData.location}</p>
                </div>
              </div>
              
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-lg font-medium hover:bg-white/20 transition-all duration-200"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Navigation Tabs */}
          <div className="flex space-x-1 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-1 mb-8 w-fit">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'overview'
                  ? 'bg-white/20 text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'students'
                  ? 'bg-white/20 text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Students
            </button>
            <button
              onClick={() => setActiveTab('add-student')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'add-student'
                  ? 'bg-white/20 text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Add Student
            </button>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800">{stats.totalStudents}</p>
                      <p className="text-gray-600">Total Students</p>
                    </div>
                  </div>
                </div>

                <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800">{stats.issuedCredentials}</p>
                      <p className="text-gray-600">Issued Credentials</p>
                    </div>
                  </div>
                </div>

                <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl">
                      <Clock className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800">{stats.pendingCredentials}</p>
                      <p className="text-gray-600">Pending Credentials</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Institution Info */}
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Institution Information</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Institution Name</p>
                      <p className="font-semibold text-gray-800">{institutionData.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="font-semibold text-gray-800">{institutionData.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Established</p>
                      <p className="font-semibold text-gray-800">{institutionData.established}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Institution Code</p>
                      <p className="font-mono text-gray-800">{institutionData.institutionCode}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Accreditation</p>
                      <p className="font-semibold text-gray-800">{institutionData.accreditation}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Contact Email</p>
                      <p className="font-semibold text-gray-800">{institutionData.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div className="space-y-6">
              {/* Search */}
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search students by name, ID, degree, or wallet address..."
                    className="w-full pl-10 pr-4 py-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Students List */}
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl shadow-xl overflow-hidden">
                <div className="p-6 border-b border-white/20">
                  <h3 className="text-xl font-bold text-gray-800">Student Credentials</h3>
                </div>
                
                <div className="divide-y divide-white/20">
                  {filteredStudents.map((student) => (
                    <div key={student.id} className="p-6 hover:bg-white/10 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <img
                            src={student.photo}
                            alt={student.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
                          />
                          <div>
                            <h4 className="font-semibold text-gray-800">{student.name}</h4>
                            <p className="text-sm text-gray-600">{student.id}</p>
                            <p className="text-sm text-gray-600">{student.degree}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Wallet className="h-3 w-3 text-gray-500" />
                              <p className="text-xs text-gray-500 font-mono">
                                {student.walletAddress.slice(0, 6)}...{student.walletAddress.slice(-4)}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-sm text-gray-600">GPA: {student.gpa}</p>
                            <p className="text-sm text-gray-600">Graduated: {student.graduationDate}</p>
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              student.status === 'issued' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {student.status === 'issued' ? (
                                <>
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Issued
                                </>
                              ) : (
                                <>
                                  <Clock className="h-3 w-3 mr-1" />
                                  Pending
                                </>
                              )}
                            </span>
                          </div>
                          
                          <div className="flex space-x-2">
                            {student.status === 'pending' && (
                              <button
                                onClick={() => handleIssueCredential(student.id)}
                                className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-1"
                              >
                                <Wallet className="h-3 w-3" />
                                <span>Issue to Wallet</span>
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteStudent(student.id)}
                              className="p-2 text-red-500 hover:bg-red-100/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Add Student Tab */}
          {activeTab === 'add-student' && (
            <div className="max-w-2xl mx-auto">
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Add New Student</h3>
                
                <form onSubmit={handleAddStudent} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Student Name
                      </label>
                      <input
                        type="text"
                        value={newStudent.name}
                        onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                        placeholder="Enter full name"
                        className="w-full px-4 py-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={newStudent.email}
                        onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                        placeholder="student@email.com"
                        className="w-full px-4 py-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <div className="flex items-center space-x-2">
                        <Wallet className="h-4 w-4" />
                        <span>Student Wallet Address</span>
                      </div>
                    </label>
                    <input
                      type="text"
                      value={newStudent.walletAddress}
                      onChange={(e) => setNewStudent({...newStudent, walletAddress: e.target.value})}
                      placeholder="0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4"
                      className={`w-full px-4 py-3 backdrop-blur-sm bg-white/10 border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent font-mono text-sm ${
                        newStudent.walletAddress && !isValidWalletAddress(newStudent.walletAddress)
                          ? 'border-red-300 focus:ring-red-500'
                          : 'border-white/20 focus:ring-blue-500'
                      }`}
                      required
                    />
                    {newStudent.walletAddress && !isValidWalletAddress(newStudent.walletAddress) && (
                      <p className="text-red-500 text-xs mt-1">
                        Please enter a valid Ethereum address (0x followed by 40 hexadecimal characters)
                      </p>
                    )}
                    <p className="text-gray-500 text-xs mt-1">
                      The student's MetaMask wallet address where credentials will be sent
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Degree Program
                    </label>
                    <input
                      type="text"
                      value={newStudent.degree}
                      onChange={(e) => setNewStudent({...newStudent, degree: e.target.value})}
                      placeholder="e.g., Bachelor of Science in Computer Science"
                      className="w-full px-4 py-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Graduation Date
                      </label>
                      <input
                        type="date"
                        value={newStudent.graduationDate}
                        onChange={(e) => setNewStudent({...newStudent, graduationDate: e.target.value})}
                        className="w-full px-4 py-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        GPA
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="4"
                        value={newStudent.gpa}
                        onChange={(e) => setNewStudent({...newStudent, gpa: e.target.value})}
                        placeholder="3.85"
                        className="w-full px-4 py-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Photo URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={newStudent.photo}
                      onChange={(e) => setNewStudent({...newStudent, photo: e.target.value})}
                      placeholder="https://example.com/photo.jpg"
                      className="w-full px-4 py-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={newStudent.walletAddress && !isValidWalletAddress(newStudent.walletAddress)}
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add Student Credential
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default InstitutionDashboard
