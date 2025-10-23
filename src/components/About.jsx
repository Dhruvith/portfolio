import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaMapMarkerAlt, FaGraduationCap, FaBriefcase, FaCode } from 'react-icons/fa'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const stats = [
    { label: 'Years Coding', value: '4+', icon: FaCode },
    { label: 'Projects Built', value: '15+', icon: FaBriefcase },
    { label: 'CGPA', value: '8.3', icon: FaGraduationCap },
    { label: 'Tech Stack', value: '20+', icon: FaCode },
  ]

  const techStack = [
    'HTML', 'CSS', 'JavaScript', 'React', 'Node.js',
    'SQL', 'MongoDB', 'Redis', 'AWS', 'GCP',
    'Kafka', 'Flink', 'Langchain', 'Python', 'Java', 'C/C++'
  ]

  return (
    <section id="about" ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="neon-text">SYSTEM</span>{' '}
            <span className="text-cyber-magenta">OVERVIEW</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-magenta mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="glass p-8 rounded-2xl holographic"
          >
            <h3 className="text-3xl font-orbitron font-bold text-cyber-cyan mb-6">
              About Me
            </h3>
            
            <p className="text-cyber-lightGray text-lg mb-6 leading-relaxed">
              I'm a developer who thrives at the intersection of{' '}
              <span className="text-cyber-cyan font-semibold">creativity</span> and{' '}
              <span className="text-cyber-magenta font-semibold">computation</span>.
            </p>
            
            <p className="text-cyber-lightGray text-lg mb-6 leading-relaxed">
              From crafting interactive UIs to deploying AI-driven data pipelines, 
              I enjoy solving problems that make technology feel alive. Currently building 
              scalable systems and exploring the frontiers of AI.
            </p>

            {/* Info Highlights */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-cyber-cyan text-xl" />
                <span className="text-cyber-lightGray">
                  <span className="text-white font-semibold">Based in:</span> Hyderabad, India
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <FaBriefcase className="text-cyber-magenta text-xl" />
                <span className="text-cyber-lightGray">
                  <span className="text-white font-semibold">Currently:</span> Data Engineer Intern @ Soulax
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <FaGraduationCap className="text-cyber-purple text-xl" />
                <span className="text-cyber-lightGray">
                  <span className="text-white font-semibold">Education:</span> B.Tech CS @ VIT Vellore (8.3 CGPA)
                </span>
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="mb-6">
              <h4 className="text-cyber-cyan font-orbitron font-semibold mb-3 flex items-center gap-2">
                <FaCode /> Tech Stack:
              </h4>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.05 }}
                    className="px-3 py-1 bg-cyber-darkGray text-cyber-cyan rounded-full text-sm border border-cyber-cyan/30 hover:border-cyber-cyan hover:shadow-neon-cyan transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            <p className="text-gray-400 italic">
              "Also a gamer 🎮 & cricket enthusiast who believes great code is like great 
              gameplay — intuitive, fast, and immersive."
            </p>
          </motion.div>

          {/* Right - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass p-6 rounded-xl text-center card-hover"
              >
                <stat.icon className="text-4xl text-cyber-cyan mx-auto mb-3" />
                <h3 className="text-4xl font-orbitron font-bold text-white mb-2">
                  {stat.value}
                </h3>
                <p className="text-cyber-lightGray">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Additional Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 glass p-6 rounded-xl border-l-4 border-cyber-cyan"
        >
          <p className="text-cyber-lightGray text-center text-lg">
            💡 <span className="text-cyber-cyan font-semibold">Fun Fact:</span>{' '}
            When I'm not coding, you'll find me strategizing in competitive games 
            or analyzing cricket matches — both taught me the value of{' '}
            <span className="text-cyber-magenta">precision</span> and{' '}
            <span className="text-cyber-cyan">teamwork</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default About

