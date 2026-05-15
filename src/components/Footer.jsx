import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-r from-black via-slate-900 to-black border-t border-cyan-500/30">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="flex justify-center gap-4 mb-6">
            {['React', 'Vite', 'Tailwind CSS', 'Framer Motion'].map((tech, idx) => (
              <motion.span
                key={idx}
                className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 text-sm rounded-full border border-cyan-500/50 font-semibold"
                whileHover={{ scale: 1.1 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
          <motion.p
            className="text-gray-400 text-sm"
            whileHover={{ color: '#22d3ee' }}
          >
            © {currentYear} My Portfolio. All rights reserved.
          </motion.p>
          <p className="text-gray-500 text-xs">
            Built with ❤️ using <span className="text-cyan-400 font-bold">React</span>, <span className="text-blue-400 font-bold">Vite</span>, and <span className="text-purple-400 font-bold">Tailwind CSS</span>
          </p>
          <motion.div
            className="h-1 w-20 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 mx-auto rounded-full"
            layoutId="underline"
          />
        </motion.div>
      </div>
    </footer>
  )
}
