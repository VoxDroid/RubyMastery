"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Code, BookOpen, Terminal, Heart, Users, Zap, Star, Play, Download } from "lucide-react"
import ParticleBackground from "@/components/particle-background"
import FeaturedPost from "@/components/featured-post"
import BlogCard from "@/components/blog-card"
import StatsSection from "@/components/stats-section"
import TestimonialsSection from "@/components/testimonials-section"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <ParticleBackground />

      {/* Hero Section */}
      <section className="relative z-10 pt-24 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-5xl mx-auto text-center space-y-8 sm:space-y-12"
          >
            <motion.div
              className="flex justify-center"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
            >
              <motion.div
                className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-red-800 to-red-600 p-4 sm:p-6 shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <Image src="/ruby-icon.png" alt="Ruby" fill className="object-contain p-2 sm:p-3" />
                {/* Neon glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-red-500/30 blur-xl -z-10 animate-pulse" />
                <div className="absolute inset-0 rounded-2xl bg-red-400/20 blur-2xl -z-20" />
                <div className="absolute inset-0 rounded-2xl bg-pink-500/10 blur-3xl -z-30" />
              </motion.div>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="text-white">Ruby</span> <span className="text-red-500">Mastery</span>
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-light leading-relaxed max-w-4xl mx-auto px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Discover the elegance and power of the Ruby programming language
              <br className="hidden sm:block" />
              <span className="text-red-400 font-medium">where code meets poetry</span>
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Link href="/tutorials" className="group w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-red-800 to-red-600 hover:from-red-700 hover:to-red-500 rounded-2xl font-semibold text-sm sm:text-base flex items-center justify-center gap-3 sm:gap-4 transition-all duration-300 shadow-2xl shadow-red-900/50 hover:shadow-red-900/70"
                >
                  <Play className="w-5 h-5 sm:w-6 sm:h-6" />
                  Start Learning
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </Link>

              <Link href="/playground" className="group w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-black/50 border-2 border-red-800 hover:border-red-600 hover:bg-red-900/20 rounded-2xl font-semibold text-sm sm:text-base flex items-center justify-center gap-3 sm:gap-4 transition-all duration-300 shadow-2xl shadow-red-900/30"
                >
                  <Code className="w-5 h-5 sm:w-6 sm:h-6" />
                  Try Playground
                  <Terminal className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-12 text-gray-400 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {[
                { icon: Star, text: "Free & Open Source", color: "text-red-400" },
                { icon: Users, text: "Active Community", color: "text-pink-400" },
                { icon: Zap, text: "Production Ready", color: "text-red-500" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-center gap-2 sm:gap-3"
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.color}`} />
                  <span className="font-medium text-sm sm:text-base">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Features Section */}
      <section className="relative z-10 py-20 sm:py-32 bg-gradient-to-b from-transparent via-red-950/10 to-transparent">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 sm:mb-20 space-y-4 sm:space-y-6"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold px-4">
              Why Choose <span className="text-red-500">Ruby</span>?
            </h2>
            <p className="text-base sm:text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed px-4">
              Ruby combines simplicity with power, making it the perfect choice for developers who value both
              productivity and code elegance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
            {[
              {
                icon: <Code className="w-10 h-10 sm:w-12 sm:h-12 text-red-500" />,
                title: "Elegant Syntax",
                description:
                  "Ruby's clean and readable syntax makes coding a joy, focusing on developer happiness and productivity.",
                features: ["Natural language-like syntax", "Minimal boilerplate code", "Expressive and intuitive"],
              },
              {
                icon: <BookOpen className="w-10 h-10 sm:w-12 sm:h-12 text-red-500" />,
                title: "Rich Ecosystem",
                description:
                  "From Rails to Jekyll, Ruby powers frameworks that drive modern web development and beyond.",
                features: ["Ruby on Rails framework", "Extensive gem library", "Active package ecosystem"],
              },
              {
                icon: <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-red-500" />,
                title: "Vibrant Community",
                description:
                  "Join a passionate community of developers who value code quality, collaboration, and continuous learning.",
                features: ["Welcoming community", "Regular conferences", "Open source culture"],
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group bg-gradient-to-br from-black/80 to-red-950/20 p-6 sm:p-10 rounded-3xl border border-red-900/30 hover:border-red-700/50 transition-all duration-500 shadow-2xl shadow-red-900/10 hover:shadow-red-900/30 space-y-6 sm:space-y-8"
              >
                <motion.div
                  className="p-4 sm:p-5 bg-gradient-to-br from-red-950/50 to-red-900/30 rounded-2xl w-fit shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-lg sm:text-xl font-bold group-hover:text-red-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{feature.description}</p>
                <ul className="space-y-2 sm:space-y-3">
                  {feature.features.map((item, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center gap-3 text-gray-300 text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i, duration: 0.3 }}
                    >
                      <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <TutorialsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Newsletter */}
      <section className="relative z-10 py-20 sm:py-32 bg-gradient-to-t from-black via-red-950/20 to-transparent">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto bg-gradient-to-br from-red-950/30 via-black to-red-900/20 p-8 sm:p-16 rounded-3xl border border-red-800/30 shadow-2xl shadow-red-900/20 text-center space-y-8 sm:space-y-10"
          >
            <motion.div className="flex justify-center" whileHover={{ scale: 1.1, rotate: 5 }}>
              <div className="p-4 sm:p-6 bg-gradient-to-br from-red-800 to-red-600 rounded-3xl shadow-2xl shadow-red-900/50">
                <Download className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
            </motion.div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">Stay Updated with Ruby</h3>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              Get the latest Ruby tutorials, tips, and community news delivered directly to your inbox. Join thousands
              of developers already learning with us.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 sm:gap-6 max-w-2xl mx-auto">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                type="email"
                placeholder="Enter your email address"
                className="w-full px-6 sm:px-8 py-4 sm:py-5 bg-black/50 border border-red-800/50 focus:border-red-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-600/50 flex-grow text-white placeholder-gray-400 text-sm sm:text-base"
              />
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 rounded-2xl font-semibold text-sm sm:text-base transition-all duration-300 shadow-2xl shadow-red-900/50 whitespace-nowrap"
              >
                Subscribe Now
              </motion.button>
            </form>
            <p className="text-gray-500 text-sm">No spam, unsubscribe at any time. We respect your privacy.</p>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

function TutorialsSection() {
  return (
    <section className="relative z-10 py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20 space-y-4 sm:space-y-6"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold px-4">
            Latest <span className="text-red-500">Tutorials</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed px-4">
            Step-by-step guides to help you master Ruby programming from basics to advanced concepts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-16 sm:mb-20"
        >
          <FeaturedPost
            title="Getting Started with Ruby: A Complete Beginner's Guide"
            excerpt="Learn the fundamentals of Ruby programming language, set up your development environment, and write your first Ruby program. This comprehensive guide covers everything you need to know to start your Ruby journey."
            image="/placeholder.svg?height=400&width=800"
            date="May 28, 2025"
            slug="/tutorials/getting-started"
            readTime="15 min read"
            difficulty="Beginner"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          {[
            {
              title: "Understanding Ruby Classes and Objects",
              excerpt:
                "Dive deep into Ruby's object-oriented programming with classes, inheritance, and advanced OOP concepts.",
              image: "/placeholder.svg?height=200&width=400",
              date: "May 25, 2025",
              slug: "/tutorials/ruby-classes",
              readTime: "12 min read",
              difficulty: "Intermediate",
            },
            {
              title: "Essential Ruby Gems Every Developer Should Know",
              excerpt:
                "Explore the most important Ruby gems that will supercharge your development workflow and productivity.",
              image: "/placeholder.svg?height=200&width=400",
              date: "May 22, 2025",
              slug: "/tutorials/essential-gems",
              readTime: "10 min read",
              difficulty: "Intermediate",
            },
            {
              title: "Metaprogramming Magic in Ruby",
              excerpt:
                "Learn advanced techniques for writing code that writes code using Ruby's powerful metaprogramming features.",
              image: "/placeholder.svg?height=200&width=400",
              date: "May 20, 2025",
              slug: "/tutorials/metaprogramming",
              readTime: "18 min read",
              difficulty: "Advanced",
            },
          ].map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <BlogCard
                title={post.title}
                excerpt={post.excerpt}
                image={post.image}
                date={post.date}
                slug={post.slug}
                index={index}
                readTime={post.readTime}
                difficulty={post.difficulty}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 sm:mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <Link href="/tutorials" className="group">
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-red-900/50 to-red-800/50 hover:from-red-800 hover:to-red-700 rounded-2xl font-semibold text-sm sm:text-base flex items-center gap-3 sm:gap-4 mx-auto transition-all duration-300 shadow-2xl shadow-red-900/30 border border-red-800/50 hover:border-red-600"
            >
              View All Tutorials
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
