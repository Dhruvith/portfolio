import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const BootScreen = () => {
  const [progress, setProgress] = useState(0)
  const [text, setText] = useState('')
  
  const bootSequence = [
    '> Initializing Portfolio System...',
    '> Loading Core Modules...',
    '> Establishing Neural Link...',
    '> Activating Holographic Interface...',
    '> System Online ✓'
  ]

  useEffect(() => {
    let currentLine = 0
    let currentText = ''
    
    const typeInterval = setInterval(() => {
      if (currentLine < bootSequence.length) {
        if (currentText.length < bootSequence[currentLine].length) {
          currentText += bootSequence[currentLine][currentText.length]
          setText(prevText => {
            const lines = prevText.split('\n')
            lines[currentLine] = currentText
            return lines.join('\n')
          })
        } else {
          currentLine++
          currentText = ''
          setText(prevText => prevText + '\n')
        }
      }
    }, 50)

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => {
      clearInterval(typeInterval)
      clearInterval(progressInterval)
    }
  }, [])

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-cyber-dark flex items-center justify-center"
    >
      <div className="max-w-2xl w-full px-8">
        {/* Logo/Brand */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl font-orbitron font-bold neon-text mb-2">
            DC
          </h1>
          <p className="text-cyber-cyan text-sm tracking-widest">
            DHRUVITH CHOKKARAPU
          </p>
        </motion.div>

        {/* Boot Text */}
        <div className="glass p-6 rounded-lg mb-6 font-mono text-sm min-h-[200px]">
          <pre className="text-cyber-cyan whitespace-pre-wrap">
            {text}
            <span className="typing-cursor">_</span>
          </pre>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="h-2 bg-cyber-darkGray rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-magenta"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <div className="text-center mt-2 text-cyber-cyan font-mono text-xs">
            {progress}% COMPLETE
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-cyber-cyan opacity-30"></div>
        <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-cyber-magenta opacity-30"></div>
      </div>
    </motion.div>
  )
}

export default BootScreen

