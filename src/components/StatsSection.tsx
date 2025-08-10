import React from 'react'
import { TrendingUp, Users, Globe, Award } from 'lucide-react'

const StatsSection = () => {
  const stats = [
    {
      icon: Users,
      number: '10,000+',
      label: 'Verified Students',
      description: 'Students with blockchain-secured credentials',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Globe,
      number: '500+',
      label: 'Partner Institutions',
      description: 'Universities and colleges worldwide',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Award,
      number: '25,000+',
      label: 'Credentials Issued',
      description: 'Secure digital diplomas and certificates',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: TrendingUp,
      number: '99.9%',
      label: 'Accuracy Rate',
      description: 'Fraud detection and prevention',
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-blue-50/50 via-purple-50/50 to-pink-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Trusted by Institutions Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join the growing network of educational institutions and students using blockchain technology 
            to secure and verify academic credentials
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${stat.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                
                <div className="text-3xl font-bold text-gray-800 mb-2">
                  {stat.number}
                </div>
                
                <div className="text-lg font-semibold text-gray-700 mb-2">
                  {stat.label}
                </div>
                
                <p className="text-sm text-gray-600">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Section */}
        <div className="mt-20">
          <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-12 shadow-xl">
            <div className="text-center max-w-4xl mx-auto">
              <blockquote className="text-2xl font-medium text-gray-800 mb-8 leading-relaxed">
                "EduChain has revolutionized how we verify international student credentials. 
                What used to take weeks now takes seconds, and we have complete confidence in the authenticity."
              </blockquote>
              
              <div className="flex items-center justify-center space-x-4">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face"
                  alt="Dr. James Wilson"
                  className="w-15 h-15 rounded-full border-2 border-white/30"
                />
                <div className="text-left">
                  <div className="font-semibold text-gray-800">Dr. James Wilson</div>
                  <div className="text-gray-600">Dean of Admissions, Harvard University</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatsSection
