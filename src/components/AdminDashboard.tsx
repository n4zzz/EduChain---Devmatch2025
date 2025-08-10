import React, { useState, useEffect } from 'react'
import { Shield, Plus, Search, Filter, Edit, Trash2, Eye, Building, Users, BarChart3, Settings, LogOut, CheckCircle, Clock, AlertTriangle, Wallet, Key } from 'lucide-react'
import { institutionStorage, type Institution } from '../utils/institutionStorage'

interface AdminDashboardProps {
  adminData: any
  onLogout: () => void
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ adminData, onLogout }) => {
  const [institutions, setInstitutions] = useState<Institution[]>([])
  const [filteredInstitutions, setFilteredInstitutions] = useState<Institution[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'pending' | 'suspended'>('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingInstitution, setEditingInstitution] = useState<Institution | null>(null)
  const [newInstitution, setNewInstitution] = useState<Partial<Institution>>({
    name: '',
    email: '',
    logo: '',
    address: '',
    phone: '',
    website: '',
    accreditation: '',
    status: 'active', // Changed default to 'active' so new institutions can login immediately
    adminNotes: '',
    contactPerson: '',
    contactEmail: '',
    loginCredentials: {
      username: '',
      password: ''
    }
  })

  // Load institutions on component mount
  useEffect(() => {
    const loadedInstitutions = institutionStorage.getInstitutions()
    setInstitutions(loadedInstitutions)
    setFilteredInstitutions(loadedInstitutions)
  }, [])

  // Filter institutions based on search and status
  useEffect(() => {
    let filtered = institutions

    if (searchTerm) {
      filtered = filtered.filter(inst =>
        inst.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inst.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inst.contactPerson.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(inst => inst.status === statusFilter)
    }

    setFilteredInstitutions(filtered)
  }, [institutions, searchTerm, statusFilter])

  const handleAddInstitution = () => {
    if (!newInstitution.name || !newInstitution.email || !newInstitution.loginCredentials?.username || !newInstitution.loginCredentials?.password) return

    const institution: Institution = {
      id: institutionStorage.generateInstitutionId(),
      name: newInstitution.name!,
      email: newInstitution.email!,
      logo: newInstitution.logo || 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop&crop=center',
      address: newInstitution.address || '',
      phone: newInstitution.phone || '',
      website: newInstitution.website || '',
      accreditation: newInstitution.accreditation || '',
      status: newInstitution.status as 'active' | 'pending' | 'suspended' || 'active', // Default to active
      dateAdded: new Date().toISOString().split('T')[0],
      adminNotes: newInstitution.adminNotes || '',
      contactPerson: newInstitution.contactPerson || '',
      contactEmail: newInstitution.contactEmail || newInstitution.email!,
      loginCredentials: {
        username: newInstitution.loginCredentials!.username.trim(), // Trim whitespace
        password: newInstitution.loginCredentials!.password.trim()  // Trim whitespace
      }
    }

    console.log('🏫 Adding new institution:', {
      name: institution.name,
      username: institution.loginCredentials.username,
      status: institution.status
    })

    institutionStorage.addInstitution(institution)
    setInstitutions(prev => [...prev, institution])
    setShowAddModal(false)
    setNewInstitution({
      name: '',
      email: '',
      logo: '',
      address: '',
      phone: '',
      website: '',
      accreditation: '',
      status: 'active', // Reset to active
      adminNotes: '',
      contactPerson: '',
      contactEmail: '',
      loginCredentials: {
        username: '',
        password: ''
      }
    })
  }

  const handleUpdateInstitution = () => {
    if (!editingInstitution) return

    // Ensure credentials are trimmed
    const updatedInstitution = {
      ...editingInstitution,
      loginCredentials: {
        username: editingInstitution.loginCredentials?.username?.trim() || '',
        password: editingInstitution.loginCredentials?.password?.trim() || ''
      }
    }

    institutionStorage.updateInstitution(editingInstitution.id, updatedInstitution)
    setInstitutions(prev => prev.map(inst => 
      inst.id === editingInstitution.id ? updatedInstitution : inst
    ))
    setEditingInstitution(null)
  }

  const handleDeleteInstitution = (institutionId: string) => {
    if (confirm('Are you sure you want to delete this institution?')) {
      institutionStorage.deleteInstitution(institutionId)
      setInstitutions(prev => prev.filter(inst => inst.id !== institutionId))
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'suspended':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'suspended':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const stats = {
    total: institutions.length,
    active: institutions.filter(i => i.status === 'active').length,
    pending: institutions.filter(i => i.status === 'pending').length,
    suspended: institutions.filter(i => i.status === 'suspended').length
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
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    EduChain Admin
                  </h1>
                  <p className="text-xs text-gray-600">Institution Management</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-800">{adminData.name}</p>
                  <div className="flex items-center space-x-1 text-xs text-gray-600">
                    <Wallet className="h-3 w-3" />
                    <span>{adminData.walletAddress && formatAddress(adminData.walletAddress)}</span>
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
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Institutions</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
                </div>
                <Building className="h-8 w-8 text-blue-500" />
              </div>
            </div>

            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active</p>
                  <p className="text-3xl font-bold text-green-600">{stats.active}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </div>

            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </div>

            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Suspended</p>
                  <p className="text-3xl font-bold text-red-600">{stats.suspended}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-500" />
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-col md:flex-row gap-4 flex-1">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search institutions..."
                    className="w-full pl-10 pr-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
              >
                <Plus className="h-5 w-5" />
                <span>Add Institution</span>
              </button>
            </div>
          </div>

          {/* Institutions Table */}
          <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="backdrop-blur-sm bg-white/10 border-b border-white/20">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Institution</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Contact</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Login</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Date Added</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredInstitutions.map((institution) => (
                    <tr key={institution.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={institution.logo}
                            alt={institution.name}
                            className="w-10 h-10 rounded-full object-cover border border-white/20"
                          />
                          <div>
                            <p className="font-medium text-gray-800">{institution.name}</p>
                            <p className="text-sm text-gray-600">{institution.accreditation}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm text-gray-800">{institution.contactPerson}</p>
                          <p className="text-sm text-gray-600">{institution.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <Key className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-700 font-mono">
                            {institution.loginCredentials?.username || 'Not set'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(institution.status)}`}>
                          {getStatusIcon(institution.status)}
                          <span className="capitalize">{institution.status}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(institution.dateAdded).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingInstitution(institution)}
                            className="p-2 text-blue-600 hover:bg-blue-100/20 rounded-lg transition-colors"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteInstitution(institution.id)}
                            className="p-2 text-red-600 hover:bg-red-100/20 rounded-lg transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredInstitutions.length === 0 && (
              <div className="text-center py-12">
                <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No institutions found</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Add Institution Modal - SOLID WHITE BACKGROUND */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
                <Plus className="h-5 w-5 text-white" />
              </div>
              <span>Add New Institution</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Institution Name *</label>
                <input
                  type="text"
                  value={newInstitution.name}
                  onChange={(e) => setNewInstitution(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="Enter institution name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Email *</label>
                <input
                  type="email"
                  value={newInstitution.email}
                  onChange={(e) => setNewInstitution(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Contact Person</label>
                <input
                  type="text"
                  value={newInstitution.contactPerson}
                  onChange={(e) => setNewInstitution(prev => ({ ...prev, contactPerson: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="Enter contact person name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Phone</label>
                <input
                  type="tel"
                  value={newInstitution.phone}
                  onChange={(e) => setNewInstitution(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="Enter phone number"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-800 mb-2">Address</label>
                <input
                  type="text"
                  value={newInstitution.address}
                  onChange={(e) => setNewInstitution(prev => ({ ...prev, address: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="Enter full address"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Website</label>
                <input
                  type="url"
                  value={newInstitution.website}
                  onChange={(e) => setNewInstitution(prev => ({ ...prev, website: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="https://example.edu"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Accreditation</label>
                <input
                  type="text"
                  value={newInstitution.accreditation}
                  onChange={(e) => setNewInstitution(prev => ({ ...prev, accreditation: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="e.g., ABET Accredited"
                />
              </div>

              {/* Login Credentials Section */}
              <div className="md:col-span-2">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-4">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                    <Key className="h-5 w-5 text-blue-600" />
                    <span>Institution Login Credentials</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-2">Username *</label>
                      <input
                        type="text"
                        value={newInstitution.loginCredentials?.username || ''}
                        onChange={(e) => setNewInstitution(prev => ({ 
                          ...prev, 
                          loginCredentials: { 
                            ...prev.loginCredentials, 
                            username: e.target.value,
                            password: prev.loginCredentials?.password || ''
                          } 
                        }))}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                        placeholder="Enter login username"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-2">Password *</label>
                      <input
                        type="password"
                        value={newInstitution.loginCredentials?.password || ''}
                        onChange={(e) => setNewInstitution(prev => ({ 
                          ...prev, 
                          loginCredentials: { 
                            ...prev.loginCredentials, 
                            username: prev.loginCredentials?.username || '',
                            password: e.target.value
                          } 
                        }))}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                        placeholder="Enter login password"
                      />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-3">
                    These credentials will be used by the institution to log into their dashboard and manage student credentials.
                  </p>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-800 mb-2">Admin Notes</label>
                <textarea
                  value={newInstitution.adminNotes}
                  onChange={(e) => setNewInstitution(prev => ({ ...prev, adminNotes: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
                  rows={4}
                  placeholder="Internal notes about this institution"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-6 py-3 bg-gray-100 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAddInstitution}
                disabled={!newInstitution.name || !newInstitution.email || !newInstitution.loginCredentials?.username || !newInstitution.loginCredentials?.password}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
              >
                Add Institution
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Institution Modal */}
      {editingInstitution && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Edit Institution</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Institution Name</label>
                <input
                  type="text"
                  value={editingInstitution.name}
                  onChange={(e) => setEditingInstitution(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                  className="w-full px-3 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={editingInstitution.status}
                  onChange={(e) => setEditingInstitution(prev => prev ? ({ ...prev, status: e.target.value as any }) : null)}
                  className="w-full px-3 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={editingInstitution.email}
                  onChange={(e) => setEditingInstitution(prev => prev ? ({ ...prev, email: e.target.value }) : null)}
                  className="w-full px-3 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person</label>
                <input
                  type="text"
                  value={editingInstitution.contactPerson}
                  onChange={(e) => setEditingInstitution(prev => prev ? ({ ...prev, contactPerson: e.target.value }) : null)}
                  className="w-full px-3 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Login Credentials Edit Section */}
              <div className="md:col-span-2">
                <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-4 mb-4">
                  <h4 className="text-md font-semibold text-gray-800 mb-3 flex items-center space-x-2">
                    <Key className="h-4 w-4 text-blue-600" />
                    <span>Login Credentials</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                      <input
                        type="text"
                        value={editingInstitution.loginCredentials?.username || ''}
                        onChange={(e) => setEditingInstitution(prev => prev ? ({ 
                          ...prev, 
                          loginCredentials: { 
                            ...prev.loginCredentials, 
                            username: e.target.value,
                            password: prev.loginCredentials?.password || ''
                          } 
                        }) : null)}
                        className="w-full px-3 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                      <input
                        type="password"
                        value={editingInstitution.loginCredentials?.password || ''}
                        onChange={(e) => setEditingInstitution(prev => prev ? ({ 
                          ...prev, 
                          loginCredentials: { 
                            ...prev.loginCredentials, 
                            username: prev.loginCredentials?.username || '',
                            password: e.target.value
                          } 
                        }) : null)}
                        className="w-full px-3 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Notes</label>
                <textarea
                  value={editingInstitution.adminNotes}
                  onChange={(e) => setEditingInstitution(prev => prev ? ({ ...prev, adminNotes: e.target.value }) : null)}
                  className="w-full px-3 py-2 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setEditingInstitution(null)}
                className="px-6 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-xl font-medium hover:bg-white/20 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateInstitution}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
              >
                Update Institution
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
