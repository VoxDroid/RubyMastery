"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, BookOpen, Filter } from "lucide-react"
import BlogCard from "@/components/blog-card"
import ParticleBackground from "@/components/particle-background"

export default function Tutorials() {
  const [searchTerm, setSearchTerm] = useState("")

  const tutorials = [
    {
      title: "Getting Started with Ruby",
      excerpt: "Learn the fundamentals of Ruby programming language and set up your development environment.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 28, 2025",
      slug: "/tutorials/getting-started",
      category: "Beginner",
    },
    {
      title: "Understanding Ruby Classes",
      excerpt: "Dive deep into Ruby's object-oriented programming with classes and inheritance.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 25, 2025",
      slug: "/tutorials/ruby-classes",
      category: "Intermediate",
    },
    {
      title: "Ruby Gems You Should Know",
      excerpt: "Explore essential Ruby gems that will supercharge your development workflow.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 22, 2025",
      slug: "/tutorials/essential-gems",
      category: "Intermediate",
    },
    {
      title: "Metaprogramming in Ruby",
      excerpt: "Learn advanced techniques for writing code that writes code in Ruby.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 20, 2025",
      slug: "/tutorials/metaprogramming",
      category: "Advanced",
    },
    {
      title: "Building a CLI Tool with Ruby",
      excerpt: "Create powerful command-line interfaces using Ruby's standard library.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 18, 2025",
      slug: "/tutorials/cli-tool",
      category: "Intermediate",
    },
    {
      title: "Ruby on Rails Basics",
      excerpt: "Get started with the Ruby on Rails framework for web development.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 15, 2025",
      slug: "/tutorials/rails-basics",
      category: "Beginner",
    },
    {
      title: "Testing in Ruby with RSpec",
      excerpt: "Learn how to write effective tests for your Ruby applications using RSpec.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 12, 2025",
      slug: "/tutorials/rspec-testing",
      category: "Intermediate",
    },
    {
      title: "Ruby Performance Optimization",
      excerpt: "Techniques to make your Ruby code run faster and more efficiently.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 10, 2025",
      slug: "/tutorials/performance-optimization",
      category: "Advanced",
    },
    {
      title: "Working with APIs in Ruby",
      excerpt: "Learn how to consume and create APIs using Ruby.",
      image: "/placeholder.svg?height=200&width=400",
      date: "May 8, 2025",
      slug: "/tutorials/ruby-apis",
      category: "Intermediate",
    },
  ]

  const filteredTutorials = tutorials.filter(
    (tutorial) =>
      tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutorial.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutorial.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <ParticleBackground />

      {/* Header */}
      <section className="relative z-10 py-20 bg-gradient-to-b from-black to-red-950/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="mb-6 flex justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="w-16 h-16 rounded-md bg-gradient-to-br from-red-800 to-red-600 flex items-center justify-center shadow-lg shadow-red-900/30"
              >
                <BookOpen className="w-8 h-8 text-white" />
              </motion.div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Ruby <span className="text-red-600">Tutorials</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-300">
              Comprehensive guides to help you master the Ruby programming language
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="relative z-10 py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search tutorials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-black border border-red-900/50 focus:border-red-700 rounded-lg shadow-inner shadow-red-900/10 focus:outline-none focus:ring-2 focus:ring-red-700/50 transition-colors"
              />
            </div>
            <div className="flex gap-2 mt-4 flex-wrap">
              <button
                onClick={() => setSearchTerm("")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${searchTerm === "" ? "bg-red-800 text-white" : "bg-black border border-red-900/50 text-gray-300"}`}
              >
                All
              </button>
              <button
                onClick={() => setSearchTerm("beginner")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${searchTerm.toLowerCase() === "beginner" ? "bg-red-800 text-white" : "bg-black border border-red-900/50 text-gray-300"}`}
              >
                Beginner
              </button>
              <button
                onClick={() => setSearchTerm("intermediate")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${searchTerm.toLowerCase() === "intermediate" ? "bg-red-800 text-white" : "bg-black border border-red-900/50 text-gray-300"}`}
              >
                Intermediate
              </button>
              <button
                onClick={() => setSearchTerm("advanced")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${searchTerm.toLowerCase() === "advanced" ? "bg-red-800 text-white" : "bg-black border border-red-900/50 text-gray-300"}`}
              >
                Advanced
              </button>
            </div>
          </motion.div>

          {/* Tutorials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTutorials.length > 0 ? (
              filteredTutorials.map((tutorial, index) => (
                <BlogCard
                  key={index}
                  title={tutorial.title}
                  excerpt={tutorial.excerpt}
                  image={tutorial.image}
                  date={tutorial.date}
                  slug={tutorial.slug}
                  index={index}
                />
              ))
            ) : (
              <div className="col-span-3 py-20 text-center">
                <Filter className="w-12 h-12 mx-auto text-red-700 mb-4" />
                <h3 className="text-2xl font-bold mb-2">No tutorials found</h3>
                <p className="text-gray-400">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
