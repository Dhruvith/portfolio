import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaTrophy, FaCertificate, FaAward, FaGoogle, FaMicrosoft } from 'react-icons/fa'
import { SiGooglecloud } from 'react-icons/si'

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const achievements = [
    {
      id: 1,
      icon: FaTrophy,
      title: 'VIT University Cricket Team',
      description: 'Represented VIT University in inter-college cricket competitions',
      category: 'Sports',
      color: 'cyan',
    },
    {
      id: 2,
      icon: FaAward,
      title: 'Google Developer Student Club',
      description: 'Active member contributing to tech events and workshops',
      category: 'Community',
      color: 'magenta',
    },
  ]

  const certifications = [
    {
      id: 1,
      icon: SiGooglecloud,
      title: 'Google Cloud Digital Leader',
      issuer: 'Google Cloud',
      color: 'cyan',
      verified: true,
    },
    {
      id: 2,
      icon: SiGooglecloud,
      title: 'Google Cloud Foundations',
      issuer: 'Google Cloud',
      color: 'cyan',
      verified: true,
    },
    {
      id: 3,
      icon: FaMicrosoft,
      title: 'Power BI Virtual Case Experience',
      issuer: 'Microsoft',
      color: 'magenta',
      verified: true,
    },
  ]

  return (
    <section id="achievements" ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="neon-text">ACCESS</span>{' '}
            <span className="text-cyber-magenta">GRANTS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-magenta mx-auto mb-4"></div>
          <p className="text-cyber-lightGray text-lg max-w-2xl mx-auto">
            Achievements, certifications, and recognition earned along the journey
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-2xl card-hover holographic"
            >
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-cyber-${achievement.color} to-cyber-magenta flex items-center justify-center flex-shrink-0`}>
                  <achievement.icon className="text-cyber-dark text-3xl" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-orbitron font-bold text-white">
                      {achievement.title}
                    </h3>
                    <span className={`px-3 py-1 bg-cyber-darkGray text-cyber-${achievement.color} rounded-full text-xs font-semibold`}>
                      {achievement.category}
                    </span>
                  </div>
                  <p className="text-cyber-lightGray leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h3 className="text-3xl font-orbitron font-bold text-center mb-8">
            <FaCertificate className="inline text-cyber-cyan mr-3" />
            <span className="text-white">Certifications</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + (index * 0.1), duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass p-6 rounded-2xl text-center card-hover"
              >
                <div className={`w-20 h-20 rounded-xl bg-gradient-to-br from-cyber-${cert.color} to-cyber-magenta flex items-center justify-center mx-auto mb-4`}>
                  <cert.icon className="text-cyber-dark text-3xl" />
                </div>
                
                <h4 className="text-lg font-orbitron font-bold text-white mb-2">
                  {cert.title}
                </h4>
                
                <p className="text-cyber-cyan text-sm mb-3">{cert.issuer}</p>
                
                {cert.verified && (
                  <div className="flex items-center justify-center gap-1 text-xs text-green-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-12 glass p-8 rounded-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-orbitron font-bold text-cyber-cyan mb-2">15+</div>
              <div className="text-cyber-lightGray text-sm">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-orbitron font-bold text-cyber-magenta mb-2">3+</div>
              <div className="text-cyber-lightGray text-sm">Certifications</div>
            </div>
            <div>
              <div className="text-4xl font-orbitron font-bold text-cyber-purple mb-2">20+</div>
              <div className="text-cyber-lightGray text-sm">Technologies</div>
            </div>
            <div>
              <div className="text-4xl font-orbitron font-bold text-cyber-cyan mb-2">8.3</div>
              <div className="text-cyber-lightGray text-sm">CGPA</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements

