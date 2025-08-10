// Institution Storage Utility
export interface Institution {
  id: string
  name: string
  email: string
  logo: string
  address: string
  phone: string
  website: string
  accreditation: string
  status: 'active' | 'pending' | 'suspended'
  dateAdded: string
  adminNotes: string
  contactPerson: string
  contactEmail: string
  loginCredentials: {
    username: string
    password: string
  }
}

const INSTITUTION_STORAGE_KEY = 'educhain_institutions'

// Default institutions data
const defaultInstitutions: Institution[] = [
  {
    id: 'INST-001',
    name: 'Global University of Technology',
    email: 'admin@globaltech.edu',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop&crop=center',
    address: '123 Education Blvd, Tech City, TC 12345',
    phone: '+1 (555) 123-4567',
    website: 'https://globaltech.edu',
    accreditation: 'ABET Accredited',
    status: 'active',
    dateAdded: '2024-01-15',
    adminNotes: 'Premier technology university with excellent track record',
    contactPerson: 'Dr. Sarah Mitchell',
    contactEmail: 'sarah.mitchell@globaltech.edu',
    loginCredentials: {
      username: 'globaltech_admin',
      password: 'SecurePass123!'
    }
  },
  {
    id: 'INST-002',
    name: 'Metropolitan Business College',
    email: 'registrar@metrobusiness.edu',
    logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=100&h=100&fit=crop&crop=center',
    address: '456 Commerce Ave, Business District, BD 67890',
    phone: '+1 (555) 987-6543',
    website: 'https://metrobusiness.edu',
    accreditation: 'AACSB Accredited',
    status: 'active',
    dateAdded: '2024-02-20',
    adminNotes: 'Leading business education institution',
    contactPerson: 'Prof. Michael Rodriguez',
    contactEmail: 'michael.rodriguez@metrobusiness.edu',
    loginCredentials: {
      username: 'metro_business',
      password: 'BusinessEdu2024'
    }
  },
  {
    id: 'INST-003',
    name: 'Riverside Community College',
    email: 'info@riverside.edu',
    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=100&h=100&fit=crop&crop=center',
    address: '789 River Road, Riverside, RV 11223',
    phone: '+1 (555) 456-7890',
    website: 'https://riverside.edu',
    accreditation: 'Regional Accreditation',
    status: 'active',
    dateAdded: '2024-03-10',
    adminNotes: 'New application under review',
    contactPerson: 'Dr. Emily Johnson',
    contactEmail: 'emily.johnson@riverside.edu',
    loginCredentials: {
      username: 'riverside_admin',
      password: 'RiverEdu456'
    }
  }
]

export const institutionStorage = {
  // Get all institutions from localStorage
  getInstitutions: (): Institution[] => {
    try {
      const stored = localStorage.getItem(INSTITUTION_STORAGE_KEY)
      if (stored) {
        const institutions = JSON.parse(stored)
        // Ensure all institutions have loginCredentials (for backward compatibility)
        return institutions.map((inst: any) => ({
          ...inst,
          loginCredentials: inst.loginCredentials || {
            username: '',
            password: ''
          }
        }))
      }
      // If no institutions exist, initialize with defaults
      institutionStorage.setInstitutions(defaultInstitutions)
      return defaultInstitutions
    } catch (error) {
      console.error('Error loading institutions:', error)
      return defaultInstitutions
    }
  },

  // Save all institutions to localStorage
  setInstitutions: (institutions: Institution[]): void => {
    try {
      localStorage.setItem(INSTITUTION_STORAGE_KEY, JSON.stringify(institutions))
    } catch (error) {
      console.error('Error saving institutions:', error)
    }
  },

  // Add a new institution
  addInstitution: (institution: Institution): void => {
    const institutions = institutionStorage.getInstitutions()
    const updatedInstitutions = [...institutions, institution]
    institutionStorage.setInstitutions(updatedInstitutions)
  },

  // Update institution
  updateInstitution: (institutionId: string, updates: Partial<Institution>): void => {
    const institutions = institutionStorage.getInstitutions()
    const updatedInstitutions = institutions.map(inst =>
      inst.id === institutionId ? { ...inst, ...updates } : inst
    )
    institutionStorage.setInstitutions(updatedInstitutions)
  },

  // Delete institution
  deleteInstitution: (institutionId: string): void => {
    const institutions = institutionStorage.getInstitutions()
    const updatedInstitutions = institutions.filter(inst => inst.id !== institutionId)
    institutionStorage.setInstitutions(updatedInstitutions)
  },

  // Get institution by ID
  getInstitutionById: (institutionId: string): Institution | null => {
    const institutions = institutionStorage.getInstitutions()
    return institutions.find(inst => inst.id === institutionId) || null
  },

  // Generate next institution ID
  generateInstitutionId: (): string => {
    const institutions = institutionStorage.getInstitutions()
    const maxId = institutions.reduce((max, inst) => {
      const idNum = parseInt(inst.id.split('-')[1])
      return idNum > max ? idNum : max
    }, 0)
    return `INST-${String(maxId + 1).padStart(3, '0')}`
  },

  // Get institutions by status
  getInstitutionsByStatus: (status: 'active' | 'pending' | 'suspended'): Institution[] => {
    const institutions = institutionStorage.getInstitutions()
    return institutions.filter(inst => inst.status === status)
  },

  // Validate institution login credentials - FIXED VERSION
  validateInstitutionLogin: (username: string, password: string): Institution | null => {
    console.log('🔍 Validating login for username:', username)
    
    const institutions = institutionStorage.getInstitutions()
    console.log('📋 All institutions:', institutions.map(i => ({
      id: i.id,
      name: i.name,
      username: i.loginCredentials?.username,
      status: i.status
    })))
    
    // Find institution by username and password
    const matchingInstitution = institutions.find(inst => {
      const hasCredentials = inst.loginCredentials && 
                           inst.loginCredentials.username && 
                           inst.loginCredentials.password
      
      if (!hasCredentials) {
        console.log(`❌ Institution ${inst.name} missing credentials`)
        return false
      }
      
      const usernameMatch = inst.loginCredentials.username.trim() === username.trim()
      const passwordMatch = inst.loginCredentials.password.trim() === password.trim()
      
      console.log(`🔐 Institution ${inst.name}:`, {
        username: inst.loginCredentials.username,
        usernameMatch,
        passwordMatch,
        status: inst.status
      })
      
      return usernameMatch && passwordMatch
    })
    
    if (matchingInstitution) {
      // Check if institution status allows login (active or pending can login)
      if (matchingInstitution.status === 'suspended') {
        console.log('🚫 Institution is suspended')
        return null
      }
      
      console.log('✅ Login successful for:', matchingInstitution.name)
      return matchingInstitution
    }
    
    console.log('❌ No matching institution found')
    return null
  }
}
