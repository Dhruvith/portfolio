import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/Dhruvith', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/dhruvith-chokkarapu-549016215/', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:dhruvith2004@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="glass mt-20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Logo/Brand */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-cyan to-cyber-magenta flex items-center justify-center">
              <span className="text-cyber-dark font-orbitron font-bold text-lg">DC</span>
            </div>
            <span className="text-cyber-cyan font-orbitron font-bold text-lg">
              DHRUVITH CHOKKARAPU
            </span>
          </div>

          {/* Copyright */}
          <div className="text-cyber-lightGray text-center">
            <p className="flex items-center gap-2">
              © 2025 Dhruvith Chokkarapu · Compiled with{' '}
              <FaHeart className="text-cyber-magenta" /> in Hyderabad
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Powered by Curiosity & Caffeine
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass rounded-lg flex items-center justify-center text-cyber-cyan hover:text-cyber-magenta hover:shadow-neon-cyan transition-all duration-300"
              >
                <social.icon className="text-xl" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

