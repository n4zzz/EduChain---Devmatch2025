// Credential Storage Utility
export interface Credential {
  id: string
  studentId: string
  walletAddress: string
  type: string
  title: string
  institution: string
  institutionLogo: string
  issueDate: string
  graduationDate: string
  gpa: string
  status: string
  blockchainHash: string
  studentName: string
  studentEmail: string
  studentPhoto: string
}

const STORAGE_KEY = 'educhain_credentials'

// Initialize with default credentials if none exist
const defaultCredentials: Credential[] = [
  {
    id: 'CRED-001',
    studentId: 'EDU-2024-001',
    walletAddress: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
    type: 'Degree',
    title: 'Bachelor of Science in Computer Science',
    institution: 'Global University of Technology',
    institutionLogo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop&crop=center',
    issueDate: 'June 15, 2024',
    graduationDate: '2024-05-15',
    gpa: '3.85',
    status: 'verified',
    blockchainHash: '0x1a2b3c4d5e6f7g8h9i0j',
    studentName: 'Sarah Johnson',
    studentEmail: 'sarah.johnson@email.com',
    studentPhoto: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'CRED-002',
    studentId: 'EDU-2024-002',
    walletAddress: '0x8ba1f109551bD432803012645Hac136c0532925a3',
    type: 'Degree',
    title: 'Master of Business Administration',
    institution: 'Global University of Technology',
    institutionLogo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop&crop=center',
    issueDate: 'January 10, 2024',
    graduationDate: '2023-12-20',
    gpa: '3.92',
    status: 'verified',
    blockchainHash: '0x2b3c4d5e6f7g8h9i0j1k',
    studentName: 'Michael Chen',
    studentEmail: 'michael.chen@email.com',
    studentPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  }
]

export const credentialStorage = {
  // Get all credentials from localStorage
  getCredentials: (): Credential[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
      // If no credentials exist, initialize with defaults
      credentialStorage.setCredentials(defaultCredentials)
      return defaultCredentials
    } catch (error) {
      console.error('Error loading credentials:', error)
      return defaultCredentials
    }
  },

  // Save all credentials to localStorage
  setCredentials: (credentials: Credential[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(credentials))
    } catch (error) {
      console.error('Error saving credentials:', error)
    }
  },

  // Add a new credential
  addCredential: (credential: Credential): void => {
    const credentials = credentialStorage.getCredentials()
    const updatedCredentials = [...credentials, credential]
    credentialStorage.setCredentials(updatedCredentials)
  },

  // Get credentials for a specific wallet address
  getCredentialsByWallet: (walletAddress: string): Credential[] => {
    const credentials = credentialStorage.getCredentials()
    return credentials.filter(cred => 
      cred.walletAddress?.toLowerCase() === walletAddress?.toLowerCase()
    )
  },

  // Get credential by student ID
  getCredentialByStudentId: (studentId: string): Credential | null => {
    const credentials = credentialStorage.getCredentials()
    return credentials.find(cred => cred.studentId === studentId) || null
  },

  // Update credential status
  updateCredentialStatus: (credentialId: string, status: string): void => {
    const credentials = credentialStorage.getCredentials()
    const updatedCredentials = credentials.map(cred =>
      cred.id === credentialId ? { ...cred, status } : cred
    )
    credentialStorage.setCredentials(updatedCredentials)
  },

  // Clear all credentials (for testing)
  clearCredentials: (): void => {
    localStorage.removeItem(STORAGE_KEY)
  },

  // Export credentials for backup
  exportCredentials: (): string => {
    const credentials = credentialStorage.getCredentials()
    return JSON.stringify(credentials, null, 2)
  },

  // Import credentials from backup
  importCredentials: (credentialsJson: string): boolean => {
    try {
      const credentials = JSON.parse(credentialsJson)
      if (Array.isArray(credentials)) {
        credentialStorage.setCredentials(credentials)
        return true
      }
      return false
    } catch (error) {
      console.error('Error importing credentials:', error)
      return false
    }
  }
}
