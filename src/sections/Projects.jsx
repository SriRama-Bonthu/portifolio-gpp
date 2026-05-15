import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github } from 'lucide-react'

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with product filtering, shopping cart, and payment integration. Built with React and Node.js.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/yourname/ecommerce',
      demo: 'https://ecommerce-demo.com',
      image: '🛍️',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A modern task management application with real-time updates, team collaboration features, and beautiful animations using Framer Motion.',
      tech: ['React', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
      github: 'https://github.com/yourname/taskapp',
      demo: 'https://taskapp-demo.com',
      image: '✅',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'AI Chat Interface',
      description: 'An AI-powered chat interface with real-time messaging, smart autosuggestions, and a polished UI. Features parallax effects and smooth animations.',
      tech: ['React', 'WebSockets', 'Express', 'OpenAI API'],
      github: 'https://github.com/yourname/aichat',
      demo: 'https://aichat-demo.com',
      image: '💬',
      color: 'from-orange-500 to-red-500',
    },
    {
      id: 4,
      title: 'Data Visualization Dashboard',
      description: 'Interactive dashboard with real-time data visualization, charts, and analytics. Optimized for performance and accessibility.',
      tech: ['React', 'Chart.js', 'PostgreSQL', 'D3.js'],
      github: 'https://github.com/yourname/dashboard',
      demo: 'https://dashboard-demo.com',
      image: '📊',
      color: 'from-green-500 to-teal-500',
    },
    {
      id: 5,
      title: 'Social Media Clone',
      description: 'Full-stack social media platform with user authentication, post creation, likes, comments, and real-time notifications.',
      tech: ['Next.js', 'PostgreSQL', 'Prisma', 'Socket.io'],
      github: 'https://github.com/yourname/socialmedia',
      demo: 'https://socialmedia-demo.com',
      image: '👥',
      color: 'from-pink-500 to-rose-500',
    },
    {
      id: 6,
      title: 'Personal Blog',
      description: 'A high-performance blog platform with SEO optimization, dark mode, search functionality, and markdown support.',
      tech: ['Next.js', 'MDX', 'Vercel', 'Tailwind CSS'],
      github: 'https://github.com/yourname/blog',
      demo: 'https://blog-demo.com',
      image: '📝',
      color: 'from-indigo-500 to-purple-500',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-b from-slate-900 via-black to-slate-900">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">Featured Projects</h2>
          <motion.div 
            className="h-1 w-40 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 mx-auto rounded-full"
            layoutId="underline"
          />
          <p className="text-gray-300 mt-4 text-lg">Showcasing my best work and technical expertise</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-black border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all hover:border-gray-500/50"
              whileHover={{ y: -12, scale: 1.02 }}
            >
              {/* Project Image/Icon */}
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center text-7xl overflow-hidden relative`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <motion.div
                  className="text-8xl relative z-10"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  {project.image}
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6 relative z-10">
                <h3 className="text-xl font-black text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4 line-clamp-2 text-sm">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`inline-block px-3 py-1 bg-gradient-to-r ${project.color} text-white text-xs rounded-full font-semibold`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg transition-all font-semibold"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={18} />
                    <span className="text-sm">Code</span>
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gradient-to-r ${project.color} text-white rounded-lg hover:shadow-lg transition-all font-semibold`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm">Demo</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
