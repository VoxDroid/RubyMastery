"use client"

import { motion } from "framer-motion"
import { Code, Heart, Gem, Globe, Github, Twitter, BookOpen } from "lucide-react"
import ParticleBackground from "@/components/particle-background"
import Link from "next/link"

export default function About() {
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
                <Gem className="w-8 h-8 text-white" />
              </motion.div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-red-600">Ruby</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-300">
              A dynamic, open source programming language with a focus on simplicity and productivity
            </p>
          </motion.div>
        </div>
      </section>

      {/* What is Ruby */}
      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="prose prose-lg prose-invert max-w-none"
            >
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Code className="text-red-500" />
                What is Ruby?
              </h2>

              <p>
                Ruby is a dynamic, interpreted, reflective, object-oriented, general-purpose programming language. It
                was designed and developed in the mid-1990s by Yukihiro "Matz" Matsumoto in Japan.
              </p>

              <p>
                Ruby is designed to be simple, complete, extensible, and portable. Developed with the philosophy of
                making programming enjoyable, Ruby emphasizes the human, rather than the computer. As Matz famously
                said:
              </p>

              <blockquote className="border-l-4 border-red-700 pl-4 italic">
                "Ruby is designed to make programmers happy."
              </blockquote>

              <p>
                Ruby features an elegant syntax that is natural to read and easy to write. It combines elements of many
                of Matz's favorite languages (Perl, Smalltalk, Eiffel, Ada, and Lisp) to form a new language that
                balances functional programming with imperative programming.
              </p>

              <div className="bg-gradient-to-br from-red-950/30 to-black p-6 rounded-lg border border-red-900/30 shadow-lg shadow-red-900/10 my-8">
                <h3 className="text-xl font-bold mb-4">Key Features of Ruby</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Everything is an object</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Flexible syntax that allows developers to omit parentheses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Dynamic typing and duck typing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Garbage collection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>First-class functions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Exception handling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Operator overloading</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>
                      Built-in support for rational numbers, complex numbers, and arbitrary-precision arithmetic
                    </span>
                  </li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Heart className="text-red-500" />
                Why Ruby?
              </h2>

              <p>
                Ruby strikes a balance between simplicity and power. It has an elegant syntax that is both easy to read
                and write. Ruby is also fully object-oriented, but also supports procedural and functional programming
                paradigms.
              </p>

              <p>
                The language is designed to minimize the confusion for programmers coming from other languages. Ruby's
                syntax is similar to many programming languages such as C and Java, so it's easy to learn for developers
                with experience in those languages.
              </p>

              <p>
                Ruby has a rich ecosystem of libraries and frameworks that make it suitable for a wide range of
                applications, from web development to data processing, automation, and more.
              </p>

              <h3 className="text-2xl font-bold mt-8 mb-4">Ruby on Rails</h3>

              <p>
                Ruby gained significant popularity with the emergence of Ruby on Rails, a web application framework
                written in Ruby. Rails follows the Model-View-Controller (MVC) architectural pattern and provides
                default structures for a database, web service, and web pages.
              </p>

              <p>Rails emphasizes the use of well-known software engineering patterns and paradigms, including:</p>

              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Convention over configuration (CoC)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Don't repeat yourself (DRY)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Active Record pattern</span>
                </li>
              </ul>

              <div className="bg-gradient-to-br from-black to-red-950/20 p-6 rounded-lg border border-red-900/30 shadow-lg shadow-red-900/10 my-8">
                <h3 className="text-xl font-bold mb-4">Ruby Code Example</h3>
                <pre className="bg-black p-4 rounded-md overflow-x-auto">
                  <code className="text-sm text-gray-300">
                    {`# A simple Ruby class
class Person
  attr_accessor :name, :age
  
  def initialize(name, age)
    @name = name
    @age = age
  end
  
  def greeting
    "Hello, my name is #{@name} and I am #{@age} years old."
  end
  
  def self.create_from_hash(hash)
    new(hash[:name], hash[:age])
  end
end

# Creating instances
person1 = Person.new("Ruby", 30)
person2 = Person.create_from_hash({ name: "Rails", age: 18 })

# Using the instances
puts person1.greeting
puts person2.greeting

# Using Ruby's block syntax
5.times do |i|
  puts "Ruby is fun! #{i + 1}"
end

# Array manipulation with Ruby's elegant syntax
languages = ["Ruby", "Python", "JavaScript"]
puts languages.map(&:upcase).join(", ")`}
                  </code>
                </pre>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="relative z-10 py-16 bg-gradient-to-b from-black to-red-950/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Globe className="text-red-500" />
                Ruby Community
              </h2>

              <p className="text-lg text-gray-300 mb-6">
                Ruby has a vibrant and welcoming community of developers around the world. Here are some ways to connect
                with fellow Rubyists:
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <Link href="https://www.ruby-lang.org/" target="_blank" rel="noopener noreferrer">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="bg-gradient-to-br from-red-950/30 to-black p-6 rounded-lg border border-red-900/30 hover:border-red-700 transition-colors shadow-lg shadow-red-900/10 h-full"
                  >
                    <Globe className="w-8 h-8 text-red-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">Official Website</h3>
                    <p className="text-gray-400">
                      Visit the official Ruby language website for documentation, downloads, and news.
                    </p>
                  </motion.div>
                </Link>

                <Link href="https://github.com/ruby/ruby" target="_blank" rel="noopener noreferrer">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="bg-gradient-to-br from-red-950/30 to-black p-6 rounded-lg border border-red-900/30 hover:border-red-700 transition-colors shadow-lg shadow-red-900/10 h-full"
                  >
                    <Github className="w-8 h-8 text-red-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">GitHub Repository</h3>
                    <p className="text-gray-400">Explore the Ruby source code and contribute to its development.</p>
                  </motion.div>
                </Link>

                <Link href="https://twitter.com/yukihiro_matz" target="_blank" rel="noopener noreferrer">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="bg-gradient-to-br from-red-950/30 to-black p-6 rounded-lg border border-red-900/30 hover:border-red-700 transition-colors shadow-lg shadow-red-900/10 h-full"
                  >
                    <Twitter className="w-8 h-8 text-red-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">Follow Matz</h3>
                    <p className="text-gray-400">
                      Follow Ruby's creator, Yukihiro Matsumoto, on Twitter for insights and updates.
                    </p>
                  </motion.div>
                </Link>

                <Link href="https://www.ruby-toolbox.com/" target="_blank" rel="noopener noreferrer">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="bg-gradient-to-br from-red-950/30 to-black p-6 rounded-lg border border-red-900/30 hover:border-red-700 transition-colors shadow-lg shadow-red-900/10 h-full"
                  >
                    <BookOpen className="w-8 h-8 text-red-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">Ruby Toolbox</h3>
                    <p className="text-gray-400">
                      Discover popular Ruby libraries and tools categorized by functionality.
                    </p>
                  </motion.div>
                </Link>
              </div>

              <div className="text-center">
                <Link href="/tutorials" className="group">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-red-800 hover:bg-red-700 rounded-md font-medium transition-colors shadow-lg shadow-red-900/30"
                  >
                    Start Learning Ruby
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
