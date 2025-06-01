"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"

interface BlogCardProps {
  title: string
  excerpt: string
  image: string
  date: string
  slug: string
  index: number
  readTime?: string
  difficulty?: string
}

export default function BlogCard({ title, excerpt, image, date, slug, index, readTime, difficulty }: BlogCardProps) {
  const getDifficultyColor = (level: string) => {
    return "text-yellow-200 bg-red-950 border-red-800"
  }

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group bg-gradient-to-br from-black/90 to-red-950/20 rounded-3xl overflow-hidden border border-red-900/30 hover:border-red-700/50 transition-all duration-500 shadow-2xl shadow-red-900/10 hover:shadow-red-900/30"
    >
      <motion.div
        className="relative h-48 sm:h-56 overflow-hidden"
        whileHover={{ scale: 1.05 }}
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
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className={`absolute top-3 sm:top-4 left-3 sm:left-4 px-2 sm:px-3 py-1 rounded-lg text-xs font-semibold border ${getDifficultyColor(difficulty)}`}
          >
            {difficulty}
          </motion.div>
        )}
      </motion.div>

      <div className="p-6 sm:p-8 space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 text-red-400 text-sm">
          <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>{date}</span>
          </motion.div>
          {readTime && (
            <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{readTime}</span>
            </motion.div>
          )}
        </div>

        <motion.h3
          className="text-lg sm:text-xl md:text-2xl font-bold group-hover:text-red-400 transition-colors duration-300 leading-tight"
          whileHover={{ x: 4 }}
          transition={{ duration: 0.2 }}
        >
          {title}
        </motion.h3>

        <motion.p
          className="text-gray-400 leading-relaxed text-sm sm:text-base"
          initial={{ opacity: 0.8 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {excerpt}
        </motion.p>

        <Link href={slug} className="group/link">
          <motion.div
            whileHover={{ x: 6 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 sm:gap-3 text-red-400 font-medium text-sm sm:text-base hover:text-red-300 transition-colors duration-300"
          >
            Read More
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover/link:translate-x-1 transition-transform duration-300" />
          </motion.div>
        </Link>
      </div>
    </motion.div>
  )
}
