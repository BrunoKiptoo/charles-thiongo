'use client'

import { motion } from 'framer-motion'
import { FileText, Building, Heart, Users2, GraduationCap, Trophy } from 'lucide-react'

const achievements = [
  {
    icon: FileText,
    title: "Kiambu Ward Fund Bill 2023",
    description: "Revenue Allocation Bill guaranteeing each of the 60 wards minimum development funding, mirroring the national CDF model.",
    year: "2023",
    impact: "60 Wards Benefited"
  },
  {
    icon: Building,
    title: "Kiambu Revenue Authority Bill 2023",
    description: "Established county-level revenue authority to improve local revenue collection efficiency and transparency.",
    year: "2023",
    impact: "Enhanced Revenue Collection"
  },
  {
    icon: Heart,
    title: "Persons with Disability Bill 2024",
    description: "Dedicated department to support PWDs, ensuring access to services, employment opportunities, and accessible infrastructure.",
    year: "2024",
    impact: "Inclusive Infrastructure"
  },
  {
    icon: Users2,
    title: "Community Health Promoters Bill 2024",
    description: "Safeguards welfare and institutional support for community health promoters, strengthening grassroots healthcare delivery.",
    year: "2024",
    impact: "Strengthened Healthcare"
  },
  {
    icon: GraduationCap,
    title: "International Scholarships Program",
    description: "Four staff members secured Master's degree scholarships in Chinese universities - highest nationwide participation.",
    year: "2024",
    impact: "Capacity Building"
  },
  {
    icon: Trophy,
    title: "CASA Games 2025 Leadership",
    description: "Led Kiambu delegation in County Assembly Sports Association Games, fostering inter-county unity and wellness.",
    year: "2025",
    impact: "Inter-County Collaboration"
  }
]

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6">
            Legislative <span className="text-gradient">Achievements</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Transforming Kiambu County through visionary legislation, inclusive policies, 
            and innovative programs that benefit all residents.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-primary-50 hover:shadow-xl transition-all duration-300 border border-neutral-100"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <achievement.icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-sm font-semibold text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
                  {achievement.year}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-neutral-800 mb-3 group-hover:text-primary-700 transition-colors">
                {achievement.title}
              </h3>
              
              <p className="text-neutral-600 mb-4 leading-relaxed">
                {achievement.description}
              </p>
              
              <div className="pt-4 border-t border-neutral-200">
                <span className="text-sm font-semibold text-accent-600">
                  Impact: {achievement.impact}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-semibold shadow-lg">
            <Trophy className="w-5 h-5" />
            <span>Recognized for Outstanding Assembly Performance</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}