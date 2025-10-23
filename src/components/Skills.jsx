import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaReact, FaNode, FaPython, FaJava, FaAws, FaDatabase,
  FaCode, FaBrain, FaServer, FaCloud
} from 'react-icons/fa'
import { 
  SiJavascript, SiMongodb, SiRedis, SiKafka, SiTailwindcss,
  SiPostgresql, SiDocker, SiFigma
} from 'react-icons/si'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Frontend Arsenal',
      icon: FaCode,
      color: 'cyan',
      skills: [
        { name: 'HTML/CSS', icon: FaCode, level: 95 },
        { name: 'JavaScript', icon: SiJavascript, level: 90 },
        { name: 'React.js', icon: FaReact, level: 92 },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 88 },
        { name: 'Responsive Design', icon: FaCode, level: 90 },
      ]
    },
    {
      title: 'Backend/Database',
      icon: FaServer,
      color: 'magenta',
      skills: [
        { name: 'Node.js', icon: FaNode, level: 85 },
        { name: 'SQL', icon: SiPostgresql, level: 88 },
        { name: 'MongoDB', icon: SiMongodb, level: 82 },
        { name: 'Redis', icon: SiRedis, level: 80 },
        { name: 'Kafka', icon: SiKafka, level: 75 },
      ]
    },
    {
      title: 'Programming Languages',
      icon: FaBrain,
      color: 'purple',
      skills: [
        { name: 'Python', icon: FaPython, level: 90 },
        { name: 'Java', icon: FaJava, level: 85 },
        { name: 'C/C++', icon: FaCode, level: 80 },
      ]
    },
    {
      title: 'Cloud & Tools',
      icon: FaCloud,
      color: 'cyan',
      skills: [
        { name: 'AWS', icon: FaAws, level: 85 },
        { name: 'Google Cloud', icon: FaCloud, level: 82 },
        { name: 'Flink', icon: FaDatabase, level: 75 },
        { name: 'Langchain', icon: FaBrain, level: 80 },
        { name: 'Docker', icon: SiDocker, level: 78 },
      ]
    },
  ]

  return (
    <section id="skills" ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="neon-text">TECH</span>{' '}
            <span className="text-cyber-magenta">ARSENAL</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-magenta mx-auto mb-4"></div>
          <p className="text-cyber-lightGray text-lg max-w-2xl mx-auto">
            Constantly upgrading modules — because tech never stops evolving
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: catIndex * 0.1, duration: 0.6 }}
              className="glass p-6 rounded-2xl holographic"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-${category.color} to-cyber-magenta flex items-center justify-center`}>
                  <category.icon className="text-cyber-dark text-2xl" />
                </div>
                <h3 className="text-2xl font-orbitron font-bold text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -50 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: (catIndex * 0.1) + (skillIndex * 0.05) }}
                  >
                    {/* Skill Name */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className={`text-cyber-${category.color} text-lg tech-icon`} />
                        <span className="text-cyber-lightGray font-medium">{skill.name}</span>
                      </div>
                      <span className="text-cyber-cyan font-mono text-sm">{skill.level}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 bg-cyber-darkGray rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ delay: (catIndex * 0.1) + (skillIndex * 0.05) + 0.3, duration: 1 }}
                        className={`h-full bg-gradient-to-r from-cyber-${category.color} to-cyber-magenta rounded-full relative`}
                      >
                        <div className="absolute right-0 top-0 bottom-0 w-2 bg-white opacity-50 blur-sm"></div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 glass p-8 rounded-2xl text-center"
        >
          <h4 className="text-2xl font-orbitron font-bold text-cyber-cyan mb-4">
            Core Knowledge Base
          </h4>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Data Structures & Algorithms',
              'Machine Learning',
              'DBMS',
              'Computer Networks',
              'Operating Systems',
              'Gen AI',
              'n8n',
              'MCP'
            ].map((course, index) => (
              <motion.span
                key={course}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + (index * 0.05) }}
                className="px-6 py-3 glass rounded-full text-cyber-lightGray border border-cyber-cyan/30 hover:border-cyber-cyan hover:text-cyber-cyan hover:shadow-neon-cyan transition-all duration-300 cursor-default font-medium"
              >
                {course}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

