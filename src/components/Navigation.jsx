import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/30">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.a 
          href="#" 
          className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent hover:from-cyan-300 hover:via-blue-300 hover:to-purple-400 transition-all"
          whileHover={{ scale: 1.05 }}
        >
          DevFolio
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-1">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-gray-300 hover:text-cyan-400 transition-colors font-medium group relative"
              whileHover={{ y: -2 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={toggleMenu}
          className="md:hidden p-2 hover:bg-cyan-500/20 rounded-lg transition-colors text-cyan-400"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          className="md:hidden bg-black/95 backdrop-blur-md border-t border-cyan-500/30 px-4 py-4 space-y-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="block text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2 px-4 rounded-lg hover:bg-cyan-500/10"
              onClick={() => setIsOpen(false)}
              whileHover={{ x: 10 }}
            >
              {link.label}
            </motion.a>
          ))}
        </motion.div>
      )}
    </nav>
  )
}
