import React from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa'

const Hero = () => {
  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/Dhruvith', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/dhruvith-chokkarapu-549016215/', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:dhruvith2004@gmail.com', label: 'Email' },
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-cyber-cyan opacity-10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyber-magenta opacity-10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            {/* Terminal Style Header */}
            <div className="mb-6 font-mono text-cyber-cyan text-sm">
              <span className="opacity-50">dhruvith@portfolio:~$ </span>
              <TypeAnimation
                sequence={[
                  'whoami',
                  1000,
                  'cat about.txt',
                  1000,
                  'ls skills/',
                  1000,
                  'echo "Hello, World!"',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
              <span className="typing-cursor">_</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-6">
              <span className="neon-text">I BUILD</span>
              <br />
              <span className="text-cyber-lightGray">IMMERSIVE</span>
              <br />
              <span className="bg-gradient-to-r from-cyber-cyan to-cyber-magenta bg-clip-text text-transparent">
                DIGITAL SYSTEMS
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-cyber-lightGray mb-4 font-light">
              Blending <span className="text-cyber-cyan">code</span>, 
              <span className="text-cyber-magenta"> data</span> & 
              <span className="text-cyber-purple"> design</span>
            </p>

            <p className="text-lg text-gray-400 mb-8">
              Hey, I'm <span className="text-cyber-cyan font-semibold">Dhruvith Chokkarapu</span> — 
              a full-stack developer & data engineer shaping intelligent, scalable experiences.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cyber-button px-8 py-3 bg-cyber-cyan text-cyber-dark rounded-lg font-orbitron font-semibold hover:shadow-neon-cyan transition-all duration-300"
              >
                ACCESS PROJECTS
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cyber-button px-8 py-3 bg-transparent border-2 border-cyber-magenta text-cyber-magenta rounded-lg font-orbitron font-semibold hover:bg-cyber-magenta hover:text-cyber-dark transition-all duration-300 flex items-center gap-2"
              >
                <FaDownload />
                DOWNLOAD RESUME
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-12 h-12 glass rounded-lg flex items-center justify-center text-cyber-cyan hover:text-cyber-magenta hover:shadow-neon-cyan transition-all duration-300"
                >
                  <social.icon className="text-2xl" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Avatar/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
              className="absolute w-96 h-96 rounded-full border border-cyber-cyan opacity-20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute w-80 h-80 rounded-full border border-cyber-magenta opacity-20"
            />
            
            {/* Avatar Container */}
            <div className="relative z-10 holographic">
              <motion.div
                animate={{ y: [-20, 20, -20] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-64 h-64 md:w-80 md:h-80 rounded-full glass flex items-center justify-center overflow-hidden border-4 border-cyber-cyan shadow-neon-cyan"
              >
                {/* Placeholder Avatar - Replace with actual bitmoji */}
                <div className="w-full h-full bg-gradient-to-br from-cyber-cyan via-cyber-purple to-cyber-magenta flex items-center justify-center">
                  <svg className="w-48 h-48 text-cyber-dark" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                  </svg>
                </div>
              </motion.div>
            </div>

            {/* Floating Tech Icons */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 right-10 glass px-4 py-2 rounded-lg text-cyber-cyan text-sm font-mono"
            >
              &lt;React /&gt;
            </motion.div>
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-20 left-10 glass px-4 py-2 rounded-lg text-cyber-magenta text-sm font-mono"
            >
              { AI }
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-cyber-cyan rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-cyber-cyan rounded-full"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

