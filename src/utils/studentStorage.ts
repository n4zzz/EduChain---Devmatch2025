// Student Storage Utility
export interface Student {
  id: string
  name: string
  email: string
  walletAddress: string
  degree: string
  graduationDate: string
  gpa: string
  status: 'pending' | 'issued'
  issueDate: string | null
  photo: string
}

const STUDENT_STORAGE_KEY = 'educhain_students'

// Default students data
const defaultStudents: Student[] = [
  {
    id: 'EDU-2024-001',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    walletAddress: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
    degree: 'Bachelor of Science in Computer Science',
    graduationDate: '2024-05-15',
    gpa: '3.85',
    status: 'issued',
    issueDate: '2024-06-15',
    photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'EDU-2024-002',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    walletAddress: '0x8ba1f109551bD432803012645Hac136c0532925a3',
    degree: 'Master of Business Administration',
    graduationDate: '2023-12-20',
    gpa: '3.92',
    status: 'issued',
    issueDate: '2024-01-10',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'EDU-2024-004',
    name: 'Jessica Williams',
    email: 'jessica.williams@email.com',
    walletAddress: '0x9Cd8f109551bD432803012645Hac136c0532925a3',
    degree: 'Bachelor of Arts in Psychology',
    graduationDate: '2024-05-15',
    gpa: '3.67',
    status: 'pending',
    issueDate: null,
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  }
]

export const studentStorage = {
  // Get all students from localStorage
  getStudents: (): Student[] => {
    try {
      const stored = localStorage.getItem(STUDENT_STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
      // If no students exist, initialize with defaults
      studentStorage.setStudents(defaultStudents)
      return defaultStudents
    } catch (error) {
      console.error('Error loading students:', error)
      return defaultStudents
    }
  },

  // Save all students to localStorage
  setStudents: (students: Student[]): void => {
    try {
      localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(students))
    } catch (error) {
      console.error('Error saving students:', error)
    }
  },

  // Add a new student
  addStudent: (student: Student): void => {
    const students = studentStorage.getStudents()
    const updatedStudents = [...students, student]
    studentStorage.setStudents(updatedStudents)
  },

  // Update student status
  updateStudentStatus: (studentId: string, status: 'pending' | 'issued', issueDate?: string): void => {
    const students = studentStorage.getStudents()
    const updatedStudents = students.map(student =>
      student.id === studentId 
        ? { ...student, status, issueDate: issueDate || student.issueDate }
        : student
    )
    studentStorage.setStudents(updatedStudents)
  },

  // Delete a student
  deleteStudent: (studentId: string): void => {
    const students = studentStorage.getStudents()
    const updatedStudents = students.filter(student => student.id !== studentId)
    studentStorage.setStudents(updatedStudents)
  },

  // Get student by ID
  getStudentById: (studentId: string): Student | null => {
    const students = studentStorage.getStudents()
    return students.find(student => student.id === studentId) || null
  },

  // Generate next student ID
  generateStudentId: (): string => {
    const students = studentStorage.getStudents()
    const maxId = students.reduce((max, student) => {
      const idNum = parseInt(student.id.split('-')[2])
      return idNum > max ? idNum : max
    }, 0)
    return `EDU-2024-${String(maxId + 1).padStart(3, '0')}`
  }
}
