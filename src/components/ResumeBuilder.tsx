import React, { useState, useRef } from 'react'
import { ArrowLeft, Download, Eye, FileText, Palette, User, Briefcase, GraduationCap, Award, Phone, Mail, MapPin, Calendar, Plus, Trash2, Edit3 } from 'lucide-react'

interface ResumeBuilderProps {
  onBack: () => void
}

interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string
  website: string
  summary: string
}

interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa: string
}

interface Skill {
  id: string
  name: string
  level: number // Changed to number (0-100)
}

const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState<'template' | 'edit' | 'preview'>('template')
  const [selectedTemplate, setSelectedTemplate] = useState<'modern' | 'classic' | 'creative' | 'minimal'>('modern')
  const printRef = useRef<HTMLDivElement>(null)

  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    fullName: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    website: 'johndoe.dev',
    summary: 'Experienced software developer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Passionate about creating scalable solutions and mentoring junior developers.'
  })

  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: '1',
      company: 'Tech Solutions Inc.',
      position: 'Senior Software Developer',
      startDate: '2022-01',
      endDate: '',
      current: true,
      description: '• Led development of microservices architecture serving 100K+ users\n• Mentored 3 junior developers and improved team productivity by 40%\n• Implemented CI/CD pipelines reducing deployment time by 60%'
    },
    {
      id: '2',
      company: 'Digital Innovations LLC',
      position: 'Full Stack Developer',
      startDate: '2020-03',
      endDate: '2021-12',
      current: false,
      description: '• Developed responsive web applications using React and Node.js\n• Collaborated with design team to implement pixel-perfect UI components\n• Optimized database queries improving application performance by 35%'
    }
  ])

  const [education, setEducation] = useState<Education[]>([
    {
      id: '1',
      institution: 'University of Technology',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      startDate: '2016-09',
      endDate: '2020-05',
      gpa: '3.8'
    }
  ])

  const [skills, setSkills] = useState<Skill[]>([
    { id: '1', name: 'JavaScript', level: 95 },
    { id: '2', name: 'React', level: 90 },
    { id: '3', name: 'Node.js', level: 85 },
    { id: '4', name: 'Python', level: 80 },
    { id: '5', name: 'AWS', level: 70 },
    { id: '6', name: 'Docker', level: 65 }
  ])

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Clean design with accent colors and modern typography',
      preview: 'bg-gradient-to-br from-blue-50 to-indigo-100'
    },
    {
      id: 'classic',
      name: 'Classic Traditional',
      description: 'Traditional layout perfect for conservative industries',
      preview: 'bg-gradient-to-br from-gray-50 to-gray-100'
    },
    {
      id: 'creative',
      name: 'Creative Designer',
      description: 'Bold colors and creative layout for design roles',
      preview: 'bg-gradient-to-br from-purple-50 to-pink-100'
    },
    {
      id: 'minimal',
      name: 'Minimal Clean',
      description: 'Minimalist design focusing on content clarity',
      preview: 'bg-gradient-to-br from-green-50 to-teal-100'
    }
  ]

  const handleDownloadPDF = () => {
    if (printRef.current) {
      window.print()
    }
  }

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    }
    setExperiences([...experiences, newExp])
  }

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    setExperiences(experiences.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ))
  }

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter(exp => exp.id !== id))
  }

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: ''
    }
    setEducation([...education, newEdu])
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducation(education.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    ))
  }

  const removeEducation = (id: string) => {
    setEducation(education.filter(edu => edu.id !== id))
  }

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: '',
      level: 50
    }
    setSkills([...skills, newSkill])
  }

  const updateSkill = (id: string, field: keyof Skill, value: any) => {
    setSkills(skills.map(skill => 
      skill.id === id ? { ...skill, [field]: value } : skill
    ))
  }

  const removeSkill = (id: string) => {
    setSkills(skills.filter(skill => skill.id !== id))
  }

  // Template Selection Step
  if (currentStep === 'template') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center mb-8">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Home</span>
            </button>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Choose Your Resume Template
            </h1>
            <p className="text-xl text-gray-600">
              Select a professional template that matches your style and industry
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {templates.map((template) => (
              <div
                key={template.id}
                className={`relative cursor-pointer transition-all duration-200 ${
                  selectedTemplate === template.id
                    ? 'transform scale-105 shadow-2xl'
                    : 'hover:transform hover:scale-102 hover:shadow-xl'
                }`}
                onClick={() => setSelectedTemplate(template.id as any)}
              >
                <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 h-full">
                  <div className={`w-full h-48 rounded-lg mb-4 ${template.preview} flex items-center justify-center`}>
                    <FileText className="h-16 w-16 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {template.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {template.description}
                  </p>
                  {selectedTemplate === template.id && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentStep('edit')}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-200"
            >
              Continue with {templates.find(t => t.id === selectedTemplate)?.name}
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Edit Step
  if (currentStep === 'edit') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => setCurrentStep('template')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Change Template</span>
            </button>
            <div className="flex space-x-4">
              <button
                onClick={() => setCurrentStep('preview')}
                className="flex items-center space-x-2 px-6 py-2 backdrop-blur-sm bg-white/20 border border-white/30 text-gray-700 rounded-lg hover:bg-white/30 transition-all"
              >
                <Eye className="h-4 w-4" />
                <span>Preview</span>
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Edit Form */}
            <div className="space-y-8">
              {/* Personal Information */}
              <div className="backdrop-blur-md bg-white/80 border border-white/30 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <User className="h-6 w-6 text-blue-500" />
                  <h2 className="text-2xl font-semibold text-gray-800">Personal Information</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={personalInfo.fullName}
                    onChange={(e) => setPersonalInfo({...personalInfo, fullName: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={personalInfo.email}
                    onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={personalInfo.phone}
                    onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={personalInfo.location}
                    onChange={(e) => setPersonalInfo({...personalInfo, location: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Website/Portfolio"
                    value={personalInfo.website}
                    onChange={(e) => setPersonalInfo({...personalInfo, website: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
                  />
                </div>
                <textarea
                  placeholder="Professional Summary"
                  value={personalInfo.summary}
                  onChange={(e) => setPersonalInfo({...personalInfo, summary: e.target.value})}
                  rows={4}
                  className="w-full mt-4 px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Experience */}
              <div className="backdrop-blur-md bg-white/80 border border-white/30 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <Briefcase className="h-6 w-6 text-blue-500" />
                    <h2 className="text-2xl font-semibold text-gray-800">Work Experience</h2>
                  </div>
                  <button
                    onClick={addExperience}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add</span>
                  </button>
                </div>
                <div className="space-y-6">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="border border-gray-200 rounded-lg p-4 bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="font-medium text-gray-800">Experience {experiences.indexOf(exp) + 1}</h3>
                        <button
                          onClick={() => removeExperience(exp.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <input
                          type="text"
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="text"
                          placeholder="Position"
                          value={exp.position}
                          onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="month"
                          placeholder="Start Date"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <div className="flex items-center space-x-2">
                          <input
                            type="month"
                            placeholder="End Date"
                            value={exp.endDate}
                            onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                            disabled={exp.current}
                            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                          />
                          <label className="flex items-center space-x-1">
                            <input
                              type="checkbox"
                              checked={exp.current}
                              onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                              className="rounded"
                            />
                            <span className="text-sm">Current</span>
                          </label>
                        </div>
                      </div>
                      <textarea
                        placeholder="Job description and achievements"
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="backdrop-blur-md bg-white/80 border border-white/30 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <GraduationCap className="h-6 w-6 text-blue-500" />
                    <h2 className="text-2xl font-semibold text-gray-800">Education</h2>
                  </div>
                  <button
                    onClick={addEducation}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add</span>
                  </button>
                </div>
                <div className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu.id} className="border border-gray-200 rounded-lg p-4 bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="font-medium text-gray-800">Education {education.indexOf(edu) + 1}</h3>
                        <button
                          onClick={() => removeEducation(edu.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Institution"
                          value={edu.institution}
                          onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="text"
                          placeholder="Degree"
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="text"
                          placeholder="Field of Study"
                          value={edu.field}
                          onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="text"
                          placeholder="GPA (optional)"
                          value={edu.gpa}
                          onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="month"
                          placeholder="Start Date"
                          value={edu.startDate}
                          onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="month"
                          placeholder="End Date"
                          value={edu.endDate}
                          onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills with Optimized Draggable Controls */}
              <div className="backdrop-blur-md bg-white/80 border border-white/30 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <Award className="h-6 w-6 text-blue-500" />
                    <h2 className="text-2xl font-semibold text-gray-800">Skills</h2>
                  </div>
                  <button
                    onClick={addSkill}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add</span>
                  </button>
                </div>
                <div className="space-y-6">
                  {skills.map((skill) => (
                    <SkillSlider
                      key={skill.id}
                      skill={skill}
                      onUpdate={(field, value) => updateSkill(skill.id, field, value)}
                      onRemove={() => removeSkill(skill.id)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Live Preview */}
            <div className="lg:sticky lg:top-8">
              <div className="backdrop-blur-md bg-white/80 border border-white/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Live Preview</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transform scale-75 origin-top">
                  <ResumeTemplate
                    template={selectedTemplate}
                    personalInfo={personalInfo}
                    experiences={experiences}
                    education={education}
                    skills={skills}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Preview Step
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => setCurrentStep('edit')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Edit</span>
          </button>
          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentStep('edit')}
              className="flex items-center space-x-2 px-6 py-2 backdrop-blur-sm bg-white/20 border border-white/30 text-gray-700 rounded-lg hover:bg-white/30 transition-all"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit Resume</span>
            </button>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        <div className="backdrop-blur-md bg-white/80 border border-white/30 rounded-2xl p-8">
          <div ref={printRef}>
            <ResumeTemplate
              template={selectedTemplate}
              personalInfo={personalInfo}
              experiences={experiences}
              education={education}
              skills={skills}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// Optimized Real-time Draggable Skill Slider Component
interface SkillSliderProps {
  skill: Skill
  onUpdate: (field: keyof Skill, value: any) => void
  onRemove: () => void
}

const SkillSlider: React.FC<SkillSliderProps> = ({ skill, onUpdate, onRemove }) => {
  const [isDragging, setIsDragging] = useState(false)
  const [tempLevel, setTempLevel] = useState(skill.level)
  const sliderRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>()

  // Update temp level when skill level changes from outside
  React.useEffect(() => {
    if (!isDragging) {
      setTempLevel(skill.level)
    }
  }, [skill.level, isDragging])

  const updateVisualPosition = (level: number) => {
    // Update DOM directly for immediate visual feedback
    if (handleRef.current) {
      handleRef.current.style.left = `calc(${level}% - 10px)`
    }
    if (progressRef.current) {
      progressRef.current.style.width = `${level}%`
    }
  }

  const calculateLevel = (clientX: number): number => {
    if (!sliderRef.current) return tempLevel

    const rect = sliderRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    return Math.round(percentage)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
    
    const newLevel = calculateLevel(e.clientX)
    setTempLevel(newLevel)
    updateVisualPosition(newLevel)
    
    // Prevent text selection during drag
    document.body.style.userSelect = 'none'
    document.body.style.cursor = 'grabbing'
  }

  const handleMouseMove = React.useCallback((e: MouseEvent) => {
    if (!isDragging) return
    
    // Cancel any pending animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    
    // Use requestAnimationFrame for smooth 60fps updates
    animationFrameRef.current = requestAnimationFrame(() => {
      const newLevel = calculateLevel(e.clientX)
      setTempLevel(newLevel)
      updateVisualPosition(newLevel)
    })
  }, [isDragging, tempLevel])

  const handleMouseUp = React.useCallback(() => {
    if (!isDragging) return
    
    setIsDragging(false)
    
    // Update React state only once when drag ends
    onUpdate('level', tempLevel)
    
    // Restore cursor and text selection
    document.body.style.userSelect = ''
    document.body.style.cursor = ''
    
    // Cancel any pending animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [isDragging, tempLevel, onUpdate])

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove, { passive: true })
      document.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        
        // Cleanup
        document.body.style.userSelect = ''
        document.body.style.cursor = ''
        
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  const getSkillColor = (level: number) => {
    if (level >= 90) return 'from-green-500 to-emerald-500'
    if (level >= 75) return 'from-blue-500 to-cyan-500'
    if (level >= 50) return 'from-yellow-500 to-orange-500'
    return 'from-gray-400 to-gray-500'
  }

  const getSkillLabel = (level: number) => {
    if (level >= 90) return 'Expert'
    if (level >= 75) return 'Advanced'
    if (level >= 50) return 'Intermediate'
    return 'Beginner'
  }

  const currentLevel = isDragging ? tempLevel : skill.level

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <input
          type="text"
          placeholder="Skill name"
          value={skill.name}
          onChange={(e) => onUpdate('name', e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mr-4"
        />
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-600 min-w-[60px]">
            {currentLevel}%
          </span>
          <span className="text-xs text-gray-500 min-w-[80px]">
            {getSkillLabel(currentLevel)}
          </span>
          <button
            onClick={onRemove}
            className="text-red-500 hover:text-red-700 ml-2"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      {/* Optimized Real-time Draggable Slider */}
      <div className="relative">
        <div
          ref={sliderRef}
          className="w-full h-6 bg-gray-200 rounded-full cursor-pointer relative overflow-hidden select-none"
          onMouseDown={handleMouseDown}
        >
          {/* Progress Bar with Direct DOM Updates */}
          <div
            ref={progressRef}
            className={`h-full bg-gradient-to-r ${getSkillColor(currentLevel)} rounded-full transition-none`}
            style={{ width: `${currentLevel}%` }}
          />
          
          {/* Handle with Direct DOM Updates for Real-time Response */}
          <div
            ref={handleRef}
            className={`absolute top-1/2 w-5 h-5 bg-white border-2 rounded-full shadow-md cursor-grab transform -translate-y-1/2 ${
              isDragging 
                ? 'cursor-grabbing scale-110 border-blue-500 shadow-lg' 
                : 'hover:scale-105 border-gray-300'
            } transition-all duration-150`}
            style={{
              left: `calc(${currentLevel}% - 10px)`,
              zIndex: 10,
              transition: isDragging ? 'none' : 'all 0.15s ease'
            }}
          />
          
          {/* Percentage Markers */}
          <div className="absolute inset-0 flex justify-between items-center px-2 pointer-events-none">
            {[0, 25, 50, 75, 100].map((mark) => (
              <div
                key={mark}
                className="w-px h-2 bg-white/50"
                style={{ opacity: currentLevel > mark ? 0.3 : 0.6 }}
              />
            ))}
          </div>
        </div>
        
        {/* Percentage Labels */}
        <div className="flex justify-between text-xs text-gray-400 mt-1 px-1">
          <span>0%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  )
}

// Resume Template Component
interface ResumeTemplateProps {
  template: 'modern' | 'classic' | 'creative' | 'minimal'
  personalInfo: PersonalInfo
  experiences: Experience[]
  education: Education[]
  skills: Skill[]
}

const ResumeTemplate: React.FC<ResumeTemplateProps> = ({
  template,
  personalInfo,
  experiences,
  education,
  skills
}) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  const getSkillColor = (level: number) => {
    if (level >= 90) return 'bg-green-500'
    if (level >= 75) return 'bg-blue-500'
    if (level >= 50) return 'bg-yellow-500'
    return 'bg-gray-400'
  }

  const getSkillLabel = (level: number) => {
    if (level >= 90) return 'Expert'
    if (level >= 75) return 'Advanced'
    if (level >= 50) return 'Intermediate'
    return 'Beginner'
  }

  if (template === 'modern') {
    return (
      <div className="max-w-4xl mx-auto bg-white text-gray-800 font-sans">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
          <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName}</h1>
          <div className="flex flex-wrap gap-4 text-blue-100">
            <div className="flex items-center space-x-1">
              <Mail className="h-4 w-4" />
              <span>{personalInfo.email}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Phone className="h-4 w-4" />
              <span>{personalInfo.phone}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span>{personalInfo.location}</span>
            </div>
            {personalInfo.website && (
              <div className="flex items-center space-x-1">
                <FileText className="h-4 w-4" />
                <span>{personalInfo.website}</span>
              </div>
            )}
          </div>
        </div>

        <div className="p-8">
          {/* Summary */}
          {personalInfo.summary && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
                Professional Summary
              </h2>
              <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
            </div>
          )}

          {/* Experience */}
          {experiences.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
                Work Experience
              </h2>
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{exp.position}</h3>
                        <p className="text-blue-600 font-medium">{exp.company}</p>
                      </div>
                      <div className="text-gray-600 text-sm">
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </div>
                    </div>
                    <div className="text-gray-700 whitespace-pre-line">{exp.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
                Education
              </h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">
                          {edu.degree} {edu.field && `in ${edu.field}`}
                        </h3>
                        <p className="text-blue-600 font-medium">{edu.institution}</p>
                        {edu.gpa && <p className="text-gray-600">GPA: {edu.gpa}</p>}
                      </div>
                      <div className="text-gray-600 text-sm">
                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
                Skills
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div key={skill.id} className="flex items-center space-x-3">
                    <span className="font-medium text-gray-800 min-w-[100px]">{skill.name}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-3 relative">
                      <div
                        className={`h-3 rounded-full ${getSkillColor(skill.level)} transition-all duration-300`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <div className="text-right min-w-[60px]">
                      <span className="text-sm font-medium text-gray-800">{skill.level}%</span>
                      <div className="text-xs text-gray-600">{getSkillLabel(skill.level)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Add other template styles here (classic, creative, minimal)
  return <div>Template not implemented yet</div>
}

export default ResumeBuilder
