"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Star, Quote } from "lucide-react"

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Full Stack Developer",
      company: "TechCorp",
      avatar: "/placeholder.svg?height=60&width=60",
      content:
        "RubyMastery transformed my understanding of Ruby programming. The tutorials are incredibly well-structured and the community support is amazing!",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "Senior Ruby Developer",
      company: "StartupXYZ",
      avatar: "/placeholder.svg?height=60&width=60",
      content:
        "As someone who's been coding Ruby for years, I still learn new things from these comprehensive tutorials. Highly recommended for all skill levels!",
      rating: 5,
    },
    {
      name: "Emily Johnson",
      role: "Software Engineer",
      company: "DevStudio",
      avatar: "/placeholder.svg?height=60&width=60",
      content:
        "The step-by-step approach and real-world examples make learning Ruby enjoyable and practical. Perfect for beginners and experts alike!",
      rating: 5,
    },
  ]

  return (
    <section className="relative z-10 py-20 sm:py-32 bg-gradient-to-b from-transparent via-red-950/5 to-transparent">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20 space-y-4 sm:space-y-6"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold px-4">
            What <span className="text-red-500">Developers</span> Say
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed px-4">
            Don't just take our word for it. Here's what our community members have to say about their Ruby learning
            journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-gradient-to-br from-black/80 to-red-950/20 p-6 sm:p-8 rounded-3xl border border-red-900/30 hover:border-red-700/50 transition-all duration-500 shadow-2xl shadow-red-900/10 hover:shadow-red-900/30 relative h-full flex flex-col"
            >
              <motion.div
                className="absolute top-4 sm:top-6 right-4 sm:right-6 text-red-600/20"
                whileHover={{ scale: 1.2, rotate: 15 }}
                transition={{ duration: 0.3 }}
              >
                <Quote className="w-8 h-8 sm:w-10 sm:h-10" />
              </motion.div>

              {/* Rating Stars - Fixed at top */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * i, duration: 0.3 }}
                  >
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 fill-current" />
                  </motion.div>
                ))}
              </div>

              {/* Content - Flexible height */}
              <motion.div
                className="flex-grow mb-6"
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">"{testimonial.content}"</p>
              </motion.div>

              {/* Profile - Fixed at bottom */}
              <div className="flex items-center gap-4 mt-auto">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                  className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-red-600/30 flex-shrink-0"
                >
                  <Image
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <div className="flex-grow min-w-0">
                  <motion.h4
                    className="font-semibold text-white text-sm sm:text-base truncate"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.2 }}
                  >
                    {testimonial.name}
                  </motion.h4>
                  <p className="text-gray-400 text-xs sm:text-sm truncate">{testimonial.role}</p>
                  <p className="text-gray-500 text-xs truncate">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
