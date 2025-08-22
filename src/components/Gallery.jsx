import { motion } from 'framer-motion'
import { Camera, Video, Image } from 'lucide-react'

const Gallery = () => {
  const galleryItems = [
    {
      id: 1,
      type: 'image',
      src: '/profile1.jpg',
      alt: 'Besufkad Yaew - Professional Portrait',
      title: 'Professional Portrait',
      category: 'Photography',
      description: 'A professional headshot showcasing my approachable and confident personality.'
    },
    {
      id: 2,
      type: 'image',
      src: '/profile2.png',
      alt: 'Besufkad Yaew - Digital Innovator',
      title: 'Digital Innovator',
      category: 'Creative',
      description: 'Representing my passion for technology and innovation in the digital age.'
    },
    {
      id: 3,
      type: 'placeholder',
      icon: <Video className="w-12 h-12" />,
      title: 'Film Projects',
      category: 'Cinematography',
      description: 'Coming soon: Showcase of my filmmaking and video editing work.'
    },
    {
      id: 4,
      type: 'placeholder',
      icon: <Camera className="w-12 h-12" />,
      title: 'Photography',
      category: 'Creative',
      description: 'Coming soon: A collection of my photography and visual storytelling work.'
    },
    {
      id: 5,
      type: 'placeholder',
      icon: <Image className="w-12 h-12" />,
      title: 'Video Editing',
      category: 'Post-Production',
      description: 'Coming soon: Samples of my video editing work for TV programs and commercials.'
    },
    {
      id: 6,
      type: 'placeholder',
      icon: <Camera className="w-12 h-12" />,
      title: 'Behind the Scenes',
      category: 'Production',
      description: 'Coming soon: Behind-the-scenes content from film and video production projects.'
    }
  ]

  return (
    <section id="gallery" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Gallery & Media
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A visual journey through my creative work, from photography to film production
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {item.type === 'image' ? (
                // Image Item
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-200 mb-2">{item.category}</p>
                      <p className="text-xs text-gray-300">{item.description}</p>
                    </div>
                  </div>
                </div>
              ) : (
                // Placeholder Item
                <div className="aspect-square bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 flex flex-col items-center justify-center p-8 text-center group-hover:bg-gradient-to-br group-hover:from-primary-100 group-hover:to-blue-100 dark:group-hover:from-primary-800/30 dark:group-hover:to-blue-800/30 transition-all duration-300">
                  <div className="text-primary-600 dark:text-primary-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    {item.category}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Gallery Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Creative Portfolio
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6">
              My gallery showcases a blend of professional photography, film work, and creative projects. 
              Each piece represents my commitment to visual storytelling and artistic expression.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Photography
              </span>
              <span className="flex items-center gap-2">
                <Video className="w-4 h-4" />
                Videography
              </span>
              <span className="flex items-center gap-2">
                <Image className="w-4 h-4" />
                Post-Production
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Gallery 