import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt, FaRocket } from 'react-icons/fa'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      id: 1,
      title: 'WiFi-Based Indoor Geopositioning System',
      year: '2023',
      tech: ['Python', 'Scikit-learn', 'Weka', 'Flask', 'ML'],
      description: 'Built an ML-powered indoor tracking model using WiFi RSSI signals to predict user positions with high accuracy.',
      impact: 'Delivered real-time positioning dashboard with visual tracking.',
      color: 'cyan',
      github: '#',
      demo: '#',
    },
    {
      id: 2,
      title: 'AI-Powered Quiz Generator',
      year: '2023',
      tech: ['React.js', 'Langchain', 'Vector DB', 'AI'],
      description: 'Developed an AI system that auto-generates quizzes from PDFs using Langchain + vector embeddings.',
      impact: 'Boosted quiz relevance by 70%, simplified academic content generation.',
      color: 'magenta',
      github: '#',
      demo: '#',
    },
    {
      id: 3,
      title: 'Blockchain Hospital Management System',
      year: '2025',
      tech: ['Ethereum', 'Solidity', 'React.js', 'Node.js', 'IPFS'],
      description: 'Created decentralized patient record storage secured by smart contracts + IPFS for immutability.',
      impact: 'Enabled tamper-proof medical data sharing with transparency.',
      color: 'purple',
      github: '#',
      demo: '#',
    },
    {
      id: 4,
      title: 'DFinance Manager App',
      year: '2024',
      tech: ['React.js', 'Redux', 'Chart.js'],
      description: 'Built a personal finance manager to track, visualize, and analyze spending patterns.',
      impact: 'Simplified financial decisions with dynamic dashboards.',
      color: 'cyan',
      github: '#',
      demo: '#',
    },
    {
      id: 5,
      title: 'AI Fitness App',
      year: '2024',
      tech: ['React.js', 'Rapid API', 'YouTube API'],
      description: 'Web app showing workout videos for target muscles with integrated search functionality.',
      impact: 'Helped users personalize workouts through API-driven content.',
      color: 'magenta',
      github: '#',
      demo: '#',
    },
  ]

  return (
    <section id="projects" ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="neon-text">MISSIONS</span>{' '}
            <span className="text-cyber-magenta">& DEPLOYMENTS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-magenta mx-auto mb-4"></div>
          <p className="text-cyber-lightGray text-lg max-w-2xl mx-auto">
            A showcase of intelligent systems, scalable architectures, and creative solutions
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="glass p-6 rounded-2xl card-hover holographic group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-${project.color} to-cyber-magenta flex items-center justify-center`}>
                    <FaRocket className="text-cyber-dark text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-orbitron font-bold text-white group-hover:text-cyber-cyan transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-cyber-lightGray text-sm">{project.year}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-cyber-lightGray mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Impact */}
              <div className="mb-4 p-3 bg-cyber-darkGray/50 rounded-lg border-l-4 border-cyber-cyan">
                <p className="text-sm">
                  <span className="text-cyber-cyan font-semibold">Impact:</span>{' '}
                  <span className="text-cyber-lightGray">{project.impact}</span>
                </p>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-cyber-dark text-cyber-cyan rounded-full text-xs border border-cyber-cyan/30 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.a
                  href={project.github}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 cyber-button px-4 py-2 bg-transparent border border-cyber-cyan text-cyber-cyan rounded-lg hover:bg-cyber-cyan hover:text-cyber-dark transition-all duration-300 flex items-center justify-center gap-2 text-sm font-orbitron"
                >
                  <FaGithub />
                  CODE
                </motion.a>
                <motion.a
                  href={project.demo}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 cyber-button px-4 py-2 bg-cyber-cyan text-cyber-dark rounded-lg hover:shadow-neon-cyan transition-all duration-300 flex items-center justify-center gap-2 text-sm font-orbitron font-semibold"
                >
                  <FaExternalLinkAlt />
                  VIEW PROJECT
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/Dhruvith"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cyber-button inline-flex items-center gap-2 px-8 py-3 bg-transparent border-2 border-cyber-magenta text-cyber-magenta rounded-lg hover:bg-cyber-magenta hover:text-cyber-dark transition-all duration-300 font-orbitron font-semibold"
          >
            <FaGithub className="text-xl" />
            VIEW ALL PROJECTS ON GITHUB
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

