import React from 'react'
import { Shield, Globe, Award, Clock, Users, FileCheck, FileText, Palette } from 'lucide-react'

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Blockchain Security',
      description: 'Immutable credential verification using advanced blockchain technology for maximum security and trust.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Globe,
      title: 'Global Accessibility',
      description: 'Verify credentials from anywhere in the world, breaking down geographical barriers in education.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Clock,
      title: 'Instant Verification',
      description: 'Get verification results in seconds, not days. Streamline your hiring and admission processes.',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Award,
      title: 'Fraud Prevention',
      description: 'Eliminate diploma mills and fake credentials with our tamper-proof verification system.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Users,
      title: 'Multi-Stakeholder',
      description: 'Connect students, institutions, and employers in a trusted ecosystem of verified credentials.',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: FileCheck,
      title: 'Smart Contracts',
      description: 'Automated verification processes powered by smart contracts ensure accuracy and efficiency.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: FileText,
      title: 'Resume Builder',
      description: 'Create professional resumes with multiple templates and integrate your verified credentials seamlessly.',
      color: 'from-teal-500 to-cyan-500'
    },
    {
      icon: Palette,
      title: 'Custom Templates',
      description: 'Choose from modern, classic, creative, and minimal resume templates to match your professional style.',
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  return (
    <section id="features" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full backdrop-blur-sm bg-white/10 border border-white/20 text-sm font-medium text-gray-700 mb-6">
            <Award className="h-4 w-4 mr-2 text-purple-500" />
            Platform Features
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Everything You Need for
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
              Credential Excellence
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From blockchain-secured verification to professional resume building, 
            our comprehensive platform provides all the tools you need for educational and career success.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 hover:bg-white/30 transition-all duration-300 hover:transform hover:scale-105"
              >
                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} shadow-lg mb-4 group-hover:shadow-xl transition-shadow`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Ready to Transform Your Credential Management?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of institutions and professionals who trust EduChain for secure, 
              verifiable credentials and professional resume building.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200">
                Get Started Today
              </button>
              <button className="px-8 py-3 backdrop-blur-sm bg-white/10 border border-white/20 text-gray-700 rounded-xl font-semibold hover:bg-white/20 transition-all duration-200">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
