import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Next.js'],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      category: 'Tools & DevOps',
      skills: ['Git', 'Vite', 'Webpack', 'Docker', 'GitHub Actions'],
      color: 'from-orange-500 to-red-500',
    },
    {
      category: 'Design & Animation',
      skills: ['Figma', 'CSS Animations', 'SVG', 'GSAP', 'UI/UX Principles'],
      color: 'from-pink-500 to-rose-500',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-black to-slate-900">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">Skills & Expertise</h2>
          <motion.div 
            className="h-1 w-40 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 mx-auto rounded-full"
            layoutId="underline"
          />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`p-6 bg-gradient-to-br ${category.color} rounded-2xl shadow-xl border border-white/10 hover:shadow-2xl hover:border-white/20 transition-all`}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <h3 className="text-xl font-black text-white mb-4">{category.category}</h3>
              <div className="space-y-3">
                {category.skills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span className="text-white font-semibold">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Bars with animation */}
        <motion.div
          className="mt-20 space-y-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h3 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-8">Proficiency Levels</h3>
          {[
            { name: 'React & JavaScript', level: 95, color: 'from-cyan-500 to-blue-500' },
            { name: 'CSS & Animations', level: 90, color: 'from-purple-500 to-pink-500' },
            { name: 'Backend Development', level: 85, color: 'from-orange-500 to-red-500' },
            { name: 'Web Performance', level: 88, color: 'from-green-500 to-teal-500' },
          ].map((skill, idx) => (
            <motion.div key={idx}>
              <div className="flex justify-between mb-2">
                <span className="font-bold text-gray-200">{skill.name}</span>
                <span className={`font-black bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}>{skill.level}%</span>
              </div>
              <div className="h-4 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full overflow-hidden border border-gray-600">
                <motion.div
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full shadow-lg shadow-${skill.color}-500/50`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: idx * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
