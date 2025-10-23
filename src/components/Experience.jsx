import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa'

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const experiences = [
    {
      id: 1,
      role: 'Data Engineer Intern',
      company: 'Soulax',
      period: 'May 2025 – Present',
      location: 'Remote',
      type: 'Internship',
      color: 'cyan',
      achievements: [
        'Designed real-time Kafka & Flink pipelines for streaming data processing',
        'Integrated Redis caching to optimize query performance by 40%',
        'Scaled deployment infrastructure on AWS with automated CI/CD workflows',
        'Built data visualization dashboards for real-time analytics',
      ]
    },
    {
      id: 2,
      role: 'Freelance Developer',
      company: 'Self-Employed',
      period: '2024 – 2025',
      location: 'Remote',
      type: 'Freelance',
      color: 'magenta',
      achievements: [
        'Delivered AI + web applications using React, Langchain, and blockchain',
        'Created custom solutions for finance management and fitness tracking',
        'Implemented responsive, modern UIs with excellent user experience',
        'Collaborated with clients to transform ideas into production-ready apps',
      ]
    },
    {
      id: 3,
      role: 'Research & Development',
      company: 'Academic Projects',
      period: '2023 – 2024',
      location: 'VIT Vellore',
      type: 'Academic',
      color: 'purple',
      achievements: [
        'Developed ML models for indoor geopositioning using WiFi signals',
        'Built AI-powered quiz generation system with 70% relevance improvement',
        'Created blockchain-based hospital management system with IPFS',
        'Published research on intelligent systems and data analytics',
      ]
    },
  ]

  return (
    <section id="experience" ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="neon-text">TIMELINE</span>{' '}
            <span className="text-cyber-magenta">CONSOLE</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-magenta mx-auto mb-4"></div>
          <p className="text-cyber-lightGray text-lg max-w-2xl mx-auto">
            Journey through milestones, innovations, and continuous growth
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyber-cyan via-cyber-magenta to-cyber-purple"></div>

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="w-full md:w-5/12">
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass p-6 rounded-2xl holographic card-hover"
                  >
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-cyber-${exp.color} to-cyber-magenta flex items-center justify-center flex-shrink-0`}>
                        <FaBriefcase className="text-cyber-dark text-2xl" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-orbitron font-bold text-white mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-cyber-cyan font-semibold mb-2">{exp.company}</p>
                        <div className="flex flex-wrap gap-3 text-sm text-cyber-lightGray">
                          <span className="flex items-center gap-1">
                            <FaCalendar className={`text-cyber-${exp.color}`} />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <FaMapMarkerAlt className={`text-cyber-${exp.color}`} />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Type Badge */}
                    <div className="mb-4">
                      <span className={`px-3 py-1 bg-cyber-darkGray text-cyber-${exp.color} rounded-full text-xs font-semibold border border-cyber-${exp.color}/30`}>
                        {exp.type}
                      </span>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: (index * 0.2) + (i * 0.1) }}
                          className="flex items-start gap-2 text-cyber-lightGray text-sm"
                        >
                          <FaCheckCircle className={`text-cyber-${exp.color} mt-1 flex-shrink-0`} />
                          <span>{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Node */}
                <div className="hidden md:flex w-2/12 justify-center relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className={`w-6 h-6 rounded-full bg-cyber-${exp.color} shadow-neon-${exp.color} z-10`}
                  >
                    <div className={`w-full h-full rounded-full bg-cyber-${exp.color} animate-ping opacity-75`}></div>
                  </motion.div>
                </div>

                {/* Empty Space (for alternating layout) */}
                <div className="hidden md:block w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 glass p-8 rounded-2xl"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-cyber-cyan to-cyber-magenta flex items-center justify-center">
              <svg className="w-12 h-12 text-cyber-dark" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-orbitron font-bold text-white mb-2">
                B.Tech Computer Science & Engineering
              </h3>
              <p className="text-cyber-cyan font-semibold mb-1">VIT Vellore</p>
              <p className="text-cyber-lightGray">2021 – 2025 | CGPA: 8.3/10</p>
            </div>
            <div className="text-center md:text-right">
              <div className="text-4xl font-orbitron font-bold text-cyber-cyan mb-1">8.3</div>
              <div className="text-cyber-lightGray text-sm">CGPA / 10</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience

