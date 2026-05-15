import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Github, Linkedin, Send, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 2000)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-black via-slate-900 to-black">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-4">Get In Touch</h2>
          <motion.div 
            className="h-1 w-40 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"
            layoutId="underline"
          />
          <p className="text-gray-300 mt-4 text-lg">Let's connect and create something amazing together</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h3 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Let's Talk</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm always interested in hearing about new projects and opportunities. 
              Feel free to reach out with any inquiries or just to say hi!
            </p>

            {/* Contact Methods */}
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'your@email.com', href: 'mailto:your@email.com', color: 'from-cyan-500 to-blue-500' },
                { icon: Github, label: 'GitHub', value: 'github.com/yourname', href: 'https://github.com/yourname', color: 'from-purple-500 to-pink-500' },
                { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/yourname', href: 'https://linkedin.com/in/yourname', color: 'from-orange-500 to-red-500' },
              ].map((contact, idx) => (
                <motion.a
                  key={idx}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br ${contact.color} hover:shadow-lg transition-all group border border-white/10`}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <div className={`p-3 bg-gradient-to-br ${contact.color} text-white rounded-lg group-hover:scale-125 transition-transform shadow-lg`}>
                    <contact.icon size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-white/80">{contact.label}</p>
                    <p className="font-bold text-white">{contact.value}</p>
                  </div>
                  <ArrowRight size={20} className="ml-auto text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {[
                { name: 'GitHub', url: 'https://github.com/yourname', icon: Github },
                { name: 'LinkedIn', url: 'https://linkedin.com/in/yourname', icon: Linkedin },
                { name: 'Email', url: 'mailto:your@email.com', icon: Mail },
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-xl hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6 p-8 bg-gradient-to-br from-slate-900/80 to-black rounded-2xl border border-cyan-500/30 shadow-2xl shadow-cyan-500/20"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <label className="block text-sm font-bold text-cyan-400 mb-2">Your Name</label>
                <motion.input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all placeholder-gray-500"
                  required
                  whileFocus={{ scale: 1.02 }}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-cyan-400 mb-2">Your Email</label>
                <motion.input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all placeholder-gray-500"
                  required
                  whileFocus={{ scale: 1.02 }}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-cyan-400 mb-2">Message</label>
                <motion.textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows="5"
                  className="w-full px-4 py-3 bg-slate-800 border border-cyan-500/30 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none placeholder-gray-500"
                  required
                  whileFocus={{ scale: 1.02 }}
                />
              </div>

              <motion.button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {submitted ? (
                  <span className="flex items-center gap-2">✓ Message Sent!</span>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </motion.button>
            </motion.form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
