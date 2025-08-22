import { motion } from 'framer-motion'
import { ExternalLink, Github, Code, Database, Users, Video } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Chunk-Link',
      subtitle: 'File Storage & Reconstruction',
      description: 'A sophisticated file storage system with intelligent chunking and reconstruction capabilities. Built with modern web technologies for efficient file management.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'File Processing'],
      icon: <Database className="w-6 h-6" />,
      category: 'Web Application',
      link: '#',
      github: '#'
    },
    {
      title: 'Mini Blockchain',
      subtitle: 'Cryptocurrency Implementation',
      description: 'A complete blockchain implementation with proof-of-work consensus, wallet functionality, and transaction verification. Demonstrates deep understanding of distributed systems.',
      technologies: ['Python', 'Cryptography', 'Data Structures', 'Networking'],
      icon: <Code className="w-6 h-6" />,
      category: 'Backend System',
      link: '#',
      github: '#'
    },
    {
      title: 'Home Tutor Platform',
      subtitle: 'React + Ruby on Rails',
      description: 'A comprehensive platform connecting students with qualified tutors. Features user authentication, booking system, and real-time communication.',
      technologies: ['React', 'Ruby on Rails', 'PostgreSQL', 'WebSocket'],
      icon: <Users className="w-6 h-6" />,
      category: 'Full-Stack Web App',
      link: '#',
      github: '#'
    },
    {
      title: 'Film & TV Editing',
      subtitle: 'Sebez Film Production',
      description: 'Professional video editing work for weekly TV programs and commercial content. Expertise in post-production, color grading, and storytelling.',
      technologies: ['Adobe Premiere Pro', 'After Effects', 'Color Grading', 'Sound Design'],
      icon: <Video className="w-6 h-6" />,
      category: 'Creative Media',
      link: '#',
      github: null
    }
  ]

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A showcase of my technical and creative work, from software development to film production
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:scale-105 transition-all duration-300"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-200">
                    <div className="text-primary-600 dark:text-primary-400">
                      {project.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
                <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">
                  {project.category}
                </span>
              </div>

              {/* Project Description */}
              <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Interested in Working Together?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, whether it's software development, 
              creative projects, or innovative collaborations.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-primary-600 font-medium py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Let's Connect
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects 