import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-black via-slate-900 to-black">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-4">About Me</h2>
          <motion.div 
            className="h-1 w-40 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 mx-auto rounded-full"
            layoutId="underline"
          />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Image Section */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <motion.div
              className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-3xl shadow-2xl shadow-cyan-500/50 overflow-hidden p-1"
              whileHover={{ scale: 1.05, rotateY: 10 }}
              transition={{ duration: 0.4 }}
            >
              <div className="w-full h-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white text-8xl font-black rounded-3xl bg-black/20 backdrop-blur-sm">
                👨‍💻
              </div>
            </motion.div>
          </motion.div>

          {/* Text Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate full-stack developer with a keen eye for beautiful, functional design. 
              I specialize in building interactive web experiences that engage users and solve real problems with elegant solutions.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              With expertise in React, modern CSS, and animation libraries, I create websites that not only 
              look absolutely stunning but also perform flawlessly across all devices and browsers.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Currently, I'm exploring advanced animation techniques, AI integration, and cutting-edge web technologies. 
              I believe in continuous learning and staying ahead of the curve with the latest tech innovations.
            </p>

            {/* Highlight boxes */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {[
                { number: '50+', label: 'Projects', color: 'from-cyan-500 to-blue-500' },
                { number: '5+', label: 'Years Exp', color: 'from-purple-500 to-pink-500' },
                { number: '100%', label: 'Passion', color: 'from-orange-500 to-red-500' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className={`text-center p-4 bg-gradient-to-br ${item.color} rounded-xl border border-white/10 shadow-lg hover:shadow-xl`}
                  whileHover={{ y: -8, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-2xl font-black text-white">{item.number}</p>
                  <p className="text-sm text-gray-200 font-semibold">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
