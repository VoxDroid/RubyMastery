"use client"

import { motion } from "framer-motion"
import { Users, BookOpen, Code, Star } from "lucide-react"

export default function StatsSection() {
  const stats = [
    {
      icon: <Users className="w-8 h-8 sm:w-10 sm:h-10 text-red-400" />,
      number: "50K+",
      label: "Active Learners",
      description: "Developers learning Ruby",
    },
    {
      icon: <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-pink-400" />,
      number: "200+",
      label: "Tutorials",
      description: "Comprehensive guides",
    },
    {
      icon: <Code className="w-8 h-8 sm:w-10 sm:h-10 text-red-500" />,
      number: "1000+",
      label: "Code Examples",
      description: "Practical snippets",
    },
    {
      icon: <Star className="w-8 h-8 sm:w-10 sm:h-10 text-red-300" />,
      number: "4.9/5",
      label: "Rating",
      description: "Community feedback",
    },
  ]

  return (
    <section className="relative z-10 py-16 sm:py-24 bg-gradient-to-r from-red-950/10 via-black to-red-950/10">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 space-y-4 sm:space-y-6"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold px-4">
            Trusted by <span className="text-red-500">Developers</span> Worldwide
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl">Join our growing community of Ruby enthusiasts</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="text-center group space-y-4 sm:space-y-6"
            >
              <motion.div
                className="flex justify-center"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="p-4 sm:p-6 bg-gradient-to-br from-red-950/30 to-black rounded-3xl shadow-2xl shadow-red-900/20 group-hover:shadow-red-900/40 transition-shadow duration-300">
                  {stat.icon}
                </div>
              </motion.div>
              <motion.div
                className="text-3xl sm:text-4xl md:text-5xl font-black text-white"
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
              >
                {stat.number}
              </motion.div>
              <div className="space-y-1 sm:space-y-2">
                <div className="text-lg sm:text-xl font-semibold text-red-400">{stat.label}</div>
                <div className="text-sm sm:text-base text-gray-500">{stat.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
