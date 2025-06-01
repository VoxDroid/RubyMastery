"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Clock, Award } from "lucide-react"

interface FeaturedPostProps {
  title: string
  excerpt: string
  image: string
  date: string
  slug: string
  readTime?: string
  difficulty?: string
}

export default function FeaturedPost({ title, excerpt, image, date, slug, readTime, difficulty }: FeaturedPostProps) {
  const getDifficultyColor = (level: string) => {
    switch (level?.toLowerCase()) {
      case "beginner":
        return "text-yellow-200 bg-red-950 border-red-800"
      case "intermediate":
        return "text-yellow-200 bg-red-950 border-red-800"
      case "advanced":
        return "text-yellow-200 bg-red-950 border-red-800"
      default:
        return "text-yellow-200 bg-red-950 border-red-800"
    }
  }

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 bg-gradient-to-br from-red-950/20 via-black/80 to-red-900/10 p-6 sm:p-12 rounded-3xl border border-red-900/30 hover:border-red-700/50 shadow-2xl shadow-red-900/10 hover:shadow-red-900/30 transition-all duration-500"
    >
      <motion.div
        className="relative overflow-hidden rounded-3xl shadow-2xl shadow-red-900/30 aspect-video order-2 md:order-1"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
      >
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover transition-transform group-hover:scale-110 duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {difficulty && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className={`absolute top-4 sm:top-6 left-4 sm:left-6 px-3 sm:px-4 py-1 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold border ${getDifficultyColor(difficulty)}`}
          >
            {difficulty}
          </motion.div>
        )}
      </motion.div>

      <div className="flex flex-col justify-center space-y-6 sm:space-y-8 order-1 md:order-2">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-red-400">
          <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="font-medium text-sm sm:text-base">{date}</span>
          </motion.div>
          {readTime && (
            <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-medium text-sm sm:text-base">{readTime}</span>
            </motion.div>
          )}
        </div>

        <motion.h3
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold group-hover:text-red-400 transition-colors duration-300 leading-tight"
          whileHover={{ x: 8 }}
          transition={{ duration: 0.3 }}
        >
          {title}
        </motion.h3>

        <motion.p
          className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed"
          initial={{ opacity: 0.8 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {excerpt}
        </motion.p>

        <Link href={slug} className="group/link self-start">
          <motion.div
            whileHover={{ scale: 1.05, x: 8 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-3 sm:gap-4 text-red-400 font-semibold text-lg sm:text-xl hover:text-red-300 transition-colors duration-300"
          >
            <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            Read Full Tutorial
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover/link:translate-x-2 transition-transform duration-300" />
          </motion.div>
        </Link>
      </div>
    </motion.div>
  )
}
