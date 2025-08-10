import React from 'react'
import { Shield, Globe, Award, ArrowRight } from 'lucide-react'

interface HeroProps {
  onStartVerification?: () => void
}

const Hero: React.FC<HeroProps> = ({ onStartVerification }) => {
  const handleStartVerification = () => {
    if (onStartVerification) {
      onStartVerification()
    } else {
      // Fallback: scroll to verification section
      const verificationSection = document.getElementById('verify')
      if (verificationSection) {
        verificationSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        })
      }
    }
  }

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full backdrop-blur-sm bg-white/10 border border-white/20 text-sm font-medium text-gray-700">
                <Shield className="h-4 w-4 mr-2 text-blue-500" />
                Blockchain-Secured Education
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Verifiable
                </span>
                <br />
                <span className="text-gray-800">Education Credentials</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Prevent diploma fraud and increase global accessibility with blockchain-secured education credentials. 
                Verify authentic qualifications instantly and securely.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleStartVerification}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-200 flex items-center justify-center group"
              >
                Start Verification
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-xl font-semibold hover:bg-white/20 transition-all duration-200">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">10K+</div>
                <div className="text-sm text-gray-600">Verified Credentials</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">500+</div>
                <div className="text-sm text-gray-600">Partner Institutions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">99.9%</div>
                <div className="text-sm text-gray-600">Accuracy Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main Card */}
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">Digital Diploma</h3>
                    <p className="text-gray-600">Blockchain Verified</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Student ID:</span>
                    <span className="font-mono text-sm">EDU-2024-001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Institution:</span>
                    <span className="font-medium">Global University</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Degree:</span>
                    <span className="font-medium">Computer Science</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      ✓ Verified
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 p-4 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl">
                <Globe className="h-6 w-6 text-blue-500" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 p-4 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl">
                <Shield className="h-6 w-6 text-purple-500" />
              </div>
            </div>

            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-2xl blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
