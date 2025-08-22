import { motion } from 'framer-motion'
import { Code, Camera, Video, Edit3 } from 'lucide-react'

const About = () => {
  const interests = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Software Engineering',
      description: 'Passionate about building innovative web applications and software solutions using modern technologies.'
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: 'Filmmaking & Cinematography',
      description: 'Creating compelling visual stories through the art of cinematography and film direction.'
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: 'Video Editing',
      description: 'Expert in post-production editing, specializing in TV programs and commercial content.'
    },
    {
      icon: <Edit3 className="w-6 h-6" />,
      title: 'Creative Direction',
      description: 'Leading creative projects from concept to final delivery with attention to detail.'
    }
  ]

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A 22-year-old software engineering student with a passion for both technology and creative arts
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Bridging Technology & Creativity
            </h3>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                I'm a software engineering student who believes in the power of combining technical expertise 
                with creative vision. My journey spans from writing clean, efficient code to crafting 
                compelling visual narratives.
              </p>
              
              <p>
                Currently working with <span className="font-semibold text-primary-600">Sebez Film Production</span>, 
                I contribute to weekly TV program editing, bringing stories to life through meticulous 
                post-production work. This experience has taught me the importance of attention to detail 
                and the art of storytelling.
              </p>
              
              <p>
                Whether I'm developing web applications, designing user interfaces, or editing video content, 
                I approach each project with the same level of passion and dedication. I believe that great 
                software, like great films, should not only function flawlessly but also evoke emotion and 
                create meaningful experiences.
              </p>
            </div>
          </motion.div>

          {/* Interests Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {interests.map((interest, index) => (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-200">
                  <div className="text-primary-600 dark:text-primary-400">
                    {interest.icon}
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {interest.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {interest.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200 dark:border-gray-700"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">22</div>
            <div className="text-gray-600 dark:text-gray-300">Years Old</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">4+</div>
            <div className="text-gray-600 dark:text-gray-300">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">10+</div>
            <div className="text-gray-600 dark:text-gray-300">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">∞</div>
            <div className="text-gray-600 dark:text-gray-300">Creative Ideas</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About 