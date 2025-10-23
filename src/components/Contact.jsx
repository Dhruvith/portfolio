import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic here
    alert('Message sent! (Demo)')
  }

  const contactInfo = [
    { icon: FaEnvelope, label: 'Email', value: 'dhruvith2004@gmail.com', href: 'mailto:dhruvith2004@gmail.com' },
    { icon: FaLinkedin, label: 'LinkedIn', value: 'Connect with me', href: 'https://www.linkedin.com/in/dhruvith-chokkarapu-549016215/' },
    { icon: FaGithub, label: 'GitHub', value: 'Check my repos', href: 'https://github.com/Dhruvith' },
    { icon: FaMapMarkerAlt, label: 'Location', value: 'Hyderabad, India', href: '#' },
  ]

  return (
    <section id="contact" ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="neon-text">CONNECTION</span>{' '}
            <span className="text-cyber-magenta">TERMINAL</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-magenta mx-auto mb-4"></div>
          <p className="text-cyber-lightGray text-xl max-w-3xl mx-auto">
            Let's build something extraordinary together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="space-y-6"
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-orbitron font-bold text-cyber-cyan mb-6">
                Get In Touch
              </h3>
              <p className="text-cyber-lightGray mb-8 leading-relaxed">
                If you're looking for a developer who codes like a strategist and thinks 
                like a designer — you're in the right place. Ping me for collabs, 
                internships, or freelance projects.
              </p>
              
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -50 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-4 glass rounded-lg hover:border-cyber-cyan transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-cyan to-cyber-magenta flex items-center justify-center">
                      <info.icon className="text-cyber-dark text-xl" />
                    </div>
                    <div>
                      <p className="text-cyber-lightGray text-sm">{info.label}</p>
                      <p className="text-white font-semibold">{info.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="glass p-8 rounded-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-cyber-cyan font-semibold mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-cyber-darkGray text-white rounded-lg border border-cyber-cyan/30 focus:border-cyber-cyan focus:outline-none transition-all duration-300"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label className="block text-cyber-cyan font-semibold mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-cyber-darkGray text-white rounded-lg border border-cyber-cyan/30 focus:border-cyber-cyan focus:outline-none transition-all duration-300"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label className="block text-cyber-cyan font-semibold mb-2">Message</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 bg-cyber-darkGray text-white rounded-lg border border-cyber-cyan/30 focus:border-cyber-cyan focus:outline-none transition-all duration-300 resize-none"
                  placeholder="Your message..."
                />
              </div>
              
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full cyber-button px-8 py-4 bg-cyber-cyan text-cyber-dark rounded-lg font-orbitron font-bold hover:shadow-neon-cyan transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FaPaperPlane />
                SEND TRANSMISSION
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact

