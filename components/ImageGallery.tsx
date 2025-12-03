'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const galleryImages = [
  {
    src: '/assets/charles_thiongo.jpg',
    alt: 'Charles Thiongo - Official Portrait',
    title: 'Official Portrait'
  },
  {
    src: '/assets/charles_giving_speech_4_solo_photo.jpg',
    alt: 'Charles Thiongo giving a speech',
    title: 'Public Speaking'
  },
  {
    src: '/assets/charles_with_mcas.jpg',
    alt: 'Charles Thiongo with MCAs',
    title: 'Assembly Leadership'
  },
  {
    src: '/assets/charles_2.jpg',
    alt: 'Charles Thiongo in action',
    title: 'Legislative Work'
  }
]

export default function ImageGallery() {
  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-neutral-50 to-primary-50">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6">
            In <span className="text-gradient">Action</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Capturing moments of leadership, public service, and community engagement
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold text-lg">{image.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}