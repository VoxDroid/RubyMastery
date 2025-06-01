"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Play, Code, Terminal, Zap, Copy, RefreshCw, BookOpen, AlertCircle, CheckCircle, Download } from "lucide-react"
import ParticleBackground from "@/components/particle-background"
import Image from "next/image"

interface CodeSnippet {
  id: string
  title: string
  code: string
  description: string
  category: string
}

interface ExecutionResult {
  output: string
  error?: string
  executionTime: number
}

export default function Playground() {
  const [code, setCode] = useState(`# Welcome to Ruby IDE!
# Write your Ruby code and see it execute in real-time

puts "Hello, Ruby World!"

# Variables and data types
name = "Ruby Developer"
age = 25
languages = ["Ruby", "JavaScript", "Python", "C++"]

puts "Name: #{name}"
puts "Age: #{age}"
puts "Languages: #{languages.join(', ')}"

# Methods
def greet(person)
  "Hello, #{person}! Welcome to Ruby!"
end

puts greet(name)

# Classes
class Calculator
  def add(a, b)
    a + b
  end
  
  def multiply(a, b)
    a * b
  end
end

calc = Calculator.new
puts "5 + 3 = #{calc.add(5, 3)}"
puts "4 * 6 = #{calc.multiply(4, 6)}"

# Arrays and iteration
numbers = [1, 2, 3, 4, 5]
squares = numbers.map { |n| n * n }
puts "Numbers: #{numbers.join(', ')}"
puts "Squares: #{squares.join(', ')}"

# Conditional logic
if age >= 18
  puts "You are an adult!"
else
  puts "You are a minor!"
end

# String methods
text = "  Hello Ruby  "
puts "Original: '#{text}'"
puts "Stripped: '#{text.strip}'"
puts "Uppercase: #{text.upcase}"`)

  const [output, setOutput] = useState("")
  const [error, setError] = useState("")
  const [isRunning, setIsRunning] = useState(false)
  const [executionTime, setExecutionTime] = useState(0)
  const [isOpalLoaded, setIsOpalLoaded] = useState(false)
  const [isOpalLoading, setIsOpalLoading] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const opalRef = useRef<any>(null)

  const codeSnippets: CodeSnippet[] = [
    {
      id: "hello_world",
      title: "Hello World",
      category: "Basics",
      description: "Simple hello world with variables",
      code: `puts "Hello, World!"
name = "Ruby"
puts "Hello from #{name}!"
puts "Running on Opal Ruby!"`,
    },
    {
      id: "variables_types",
      title: "Variables & Types",
      category: "Basics",
      description: "Working with different data types",
      code: `# Strings
first_name = "John"
last_name = 'Doe'
full_name = first_name + " " + last_name
puts "Full name: #{full_name}"

# Numbers
age = 30
height = 5.9
puts "Age: #{age}, Height: #{height}"

# Booleans
is_student = true
is_working = false
puts "Student: #{is_student}, Working: #{is_working}"

# Arrays
fruits = ["apple", "banana", "orange", "grape"]
puts "Fruits: #{fruits.join(', ')}"

# Hashes
person = { name: "Alice", age: 25, city: "Tokyo" }
puts "Person: #{person[:name]} from #{person[:city]}"`,
    },
    {
      id: "methods",
      title: "Methods",
      category: "Functions",
      description: "Defining and calling methods",
      code: `def greet(name)
  "Hello, #{name}!"
end

def add(a, b)
  a + b
end

def factorial(n)
  return 1 if n <= 1
  n * factorial(n - 1)
end

def fibonacci(n)
  return n if n <= 1
  fibonacci(n - 1) + fibonacci(n - 2)
end

puts greet("Ruby")
puts "5 + 3 = #{add(5, 3)}"
puts "Factorial of 5 = #{factorial(5)}"
puts "Fibonacci of 7 = #{fibonacci(7)}"`,
    },
    {
      id: "classes",
      title: "Classes & Objects",
      category: "OOP",
      description: "Object-oriented programming",
      code: `class Person
  attr_accessor :name, :age
  
  def initialize(name, age)
    @name = name
    @age = age
  end
  
  def introduce
    "Hi, I'm #{@name} and I'm #{@age} years old."
  end
  
  def birthday
    @age += 1
    "Happy birthday! Now I'm #{@age}."
  end
end

class Student < Person
  attr_accessor :grade
  
  def initialize(name, age, grade)
    super(name, age)
    @grade = grade
  end
  
  def study
    "#{@name} is studying hard!"
  end
end

person = Person.new("Alice", 25)
puts person.introduce
puts person.birthday

student = Student.new("Bob", 20, "A")
puts student.introduce
puts student.study`,
    },
    {
      id: "arrays_iteration",
      title: "Arrays & Iteration",
      category: "Collections",
      description: "Working with arrays and loops",
      code: `numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Map - transform each element
squares = numbers.map { |n| n * n }
puts "Squares: #{squares.join(', ')}"

# Select - filter elements
evens = numbers.select { |n| n.even? }
puts "Even numbers: #{evens.join(', ')}"

# Reject - filter out elements
odds = numbers.reject { |n| n.even? }
puts "Odd numbers: #{odds.join(', ')}"

# Each - iterate over elements
puts "Counting:"
numbers.each do |num|
  puts "Number: #{num}"
end

# Reduce - accumulate values
sum = numbers.reduce(0) { |total, n| total + n }
puts "Sum: #{sum}"

# Find - get first matching element
first_even = numbers.find { |n| n.even? }
puts "First even: #{first_even}"`,
    },
    {
      id: "conditionals_loops",
      title: "Conditionals & Loops",
      category: "Control Flow",
      description: "If statements and loops",
      code: `# If statements
score = 85

if score >= 90
  grade = "A"
elsif score >= 80
  grade = "B"
elsif score >= 70
  grade = "C"
else
  grade = "F"
end

puts "Score: #{score}, Grade: #{grade}"

# Case statement
day = "Monday"
case day
when "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"
  puts "It's a weekday"
when "Saturday", "Sunday"
  puts "It's weekend!"
else
  puts "Invalid day"
end

# While loop
count = 1
puts "Counting to 5:"
while count <= 5
  puts count
  count += 1
end

# For loop
puts "Even numbers from 2 to 10:"
for i in 2..10
  puts i if i.even?
end`,
    },
    {
      id: "hashes_symbols",
      title: "Hashes & Symbols",
      category: "Collections",
      description: "Working with hashes and symbols",
      code: `# Hash with symbols
student = {
  name: "John Doe",
  age: 22,
  major: "Computer Science",
  gpa: 3.8,
  courses: ["Math", "Physics", "Programming"]
}

puts "Student Info:"
student.each do |key, value|
  if value.is_a?(Array)
    puts "#{key}: #{value.join(', ')}"
  else
    puts "#{key}: #{value}"
  end
end

# Adding and modifying
student[:year] = "Senior"
student[:gpa] = 3.9

puts "\\nUpdated GPA: #{student[:gpa]}"
puts "Year: #{student[:year]}"

# Hash methods
puts "\\nKeys: #{student.keys.join(', ')}"
puts "Has name? #{student.has_key?(:name)}"
puts "Course count: #{student[:courses].length}"`,
    },
    {
      id: "string_methods",
      title: "String Methods",
      category: "Strings",
      description: "String manipulation and methods",
      code: `text = "  Hello, Ruby World!  "

puts "Original: '#{text}'"
puts "Upcase: #{text.upcase}"
puts "Downcase: #{text.downcase}"
puts "Strip: '#{text.strip}'"
puts "Length: #{text.length}"

# String interpolation
name = "Ruby"
version = "Opal"
puts "Welcome to #{name} on #{version}!"

# String methods
sentence = "Ruby is awesome and powerful"
words = sentence.split(" ")
puts "Words: #{words.join(', ')}"
puts "Reversed: #{sentence.reverse}"
puts "Includes 'awesome'? #{sentence.include?('awesome')}"
puts "Starts with 'Ruby'? #{sentence.start_with?('Ruby')}"
puts "Ends with 'powerful'? #{sentence.end_with?('powerful')}"

# String replacement
new_sentence = sentence.gsub("awesome", "fantastic")
puts "Modified: #{new_sentence}"`,
    },
  ]

  // Load Opal Ruby compiler
  useEffect(() => {
    const loadOpal = async () => {
      if (!isOpalLoaded && !isOpalLoading) {
        try {
          setIsOpalLoading(true)

          // Load Opal script
          const script = document.createElement("script")
          script.src = "https://cdn.opalrb.com/opal/current/opal.min.js"
          script.async = true

          // Wait for script to load
          await new Promise((resolve, reject) => {
            script.onload = resolve
            script.onerror = reject
            document.body.appendChild(script)
          })

          // Load Opal parser
          const parserScript = document.createElement("script")
          parserScript.src = "https://cdn.opalrb.com/opal/current/opal-parser.min.js"
          parserScript.async = true

          await new Promise((resolve, reject) => {
            parserScript.onload = resolve
            parserScript.onerror = reject
            document.body.appendChild(parserScript)
          })

          // Wait for Opal to initialize
          await new Promise((resolve) => setTimeout(resolve, 500))

          if (window.Opal) {
            opalRef.current = window.Opal
            setIsOpalLoaded(true)
            setOutput("Opal Ruby compiler loaded successfully! Ready to execute Ruby code.")
          } else {
            throw new Error("Opal failed to initialize")
          }
        } catch (err) {
          console.error("Failed to load Opal:", err)
          setError("Failed to load Opal Ruby compiler. Error: " + err.message)
        } finally {
          setIsOpalLoading(false)
        }
      }
    }

    loadOpal()
  }, [isOpalLoaded, isOpalLoading])

  // Execute Ruby code using Opal
  const executeRubyCode = async () => {
    setIsRunning(true)
    setError("")
    setOutput("")

    const startTime = Date.now()

    try {
      if (!opalRef.current) {
        throw new Error("Opal compiler not loaded")
      }

      // Capture output
      let capturedOutput = ""

      // Create a custom puts function
      const originalConsoleLog = console.log
      console.log = (...args) => {
        capturedOutput += args.join(" ") + "\n"
      }

      // Compile and execute Ruby code
      const compiledJS = opalRef.current.compile(code)

      // Execute the compiled JavaScript
      eval(compiledJS)

      // Restore console.log
      console.log = originalConsoleLog

      setOutput(capturedOutput.trim())
    } catch (err) {
      console.error("Ruby execution error:", err)
      setError(`Execution error: ${err.message || err}`)
    } finally {
      const executionTime = Date.now() - startTime
      setExecutionTime(executionTime)
      setIsRunning(false)
    }
  }

  const runCode = async () => {
    if (isOpalLoaded) {
      await executeRubyCode()
    } else {
      setIsRunning(true)
      setError("")
      setOutput("")

      // If Opal is not loaded, show a message
      setTimeout(() => {
        setOutput("Opal Ruby compiler is not available. Please wait for it to load or check console for errors.")
        setIsRunning(false)
      }, 500)
    }
  }

  const loadSnippet = (snippet: CodeSnippet) => {
    setCode(snippet.code)
    setOutput("")
    setError("")
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
  }

  const clearCode = () => {
    setCode("")
    setOutput("")
    setError("")
  }

  const downloadCode = () => {
    const blob = new Blob([code], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "ruby_code.rb"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <ParticleBackground />

      {/* Header */}
      <section className="relative z-10 pt-24 pb-8 bg-gradient-to-b from-black to-red-950/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="mb-6 flex justify-center">
              <motion.div
                className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-red-800 to-red-600 p-3 shadow-lg shadow-red-900/30"
                whileHover={{ scale: 1.1 }}
              >
                <Image src="/ruby-icon.png" alt="Ruby" fill className="object-contain p-1" />
              </motion.div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-white">Ruby</span> <span className="text-red-600">IDE</span>
            </h1>
            <p className="text-base md:text-lg mb-6 text-gray-300">
              A fully functional Ruby development environment powered by Opal Ruby
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Real Ruby Execution</span>
              </div>
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-blue-500" />
                <span>Syntax Highlighting</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-purple-500" />
                <span>Live Output</span>
              </div>
            </div>
            {isOpalLoading && (
              <div className="mt-4 text-yellow-400 flex items-center justify-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                >
                  <RefreshCw className="w-4 h-4" />
                </motion.div>
                <span>Loading Opal Ruby compiler...</span>
              </div>
            )}
            {isOpalLoaded && (
              <div className="mt-4 text-green-400 flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Opal Ruby compiler loaded successfully!</span>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* IDE Interface */}
      <section className="relative z-10 py-8">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Editor */}
            <div className="lg:col-span-3">
              {/* Toolbar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-black/90 to-red-950/20 rounded-t-2xl border border-red-900/30 border-b-0"
              >
                <div className="flex items-center gap-3">
                  <Code className="w-5 h-5 text-red-500" />
                  <span className="font-semibold">main.rb</span>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    {error ? (
                      <>
                        <AlertCircle className="w-4 h-4 text-red-500" />
                        <span className="text-red-400">Error</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-green-400">Ready</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={runCode}
                    disabled={isRunning || (!isOpalLoaded && !isOpalLoading)}
                    className="px-6 py-2 bg-gradient-to-r from-green-700 to-green-600 hover:from-green-600 hover:to-green-500 rounded-lg font-medium flex items-center gap-2 transition-all duration-300 disabled:opacity-50"
                  >
                    {isRunning ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      >
                        <RefreshCw className="w-4 h-4" />
                      </motion.div>
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                    {isRunning ? "Running..." : "Run"}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={copyToClipboard}
                    className="px-4 py-2 bg-blue-900/50 hover:bg-blue-800/50 rounded-lg font-medium flex items-center gap-2 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={downloadCode}
                    className="px-4 py-2 bg-purple-900/50 hover:bg-purple-800/50 rounded-lg font-medium flex items-center gap-2 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clearCode}
                    className="px-4 py-2 bg-red-900/50 hover:bg-red-800/50 rounded-lg font-medium flex items-center gap-2 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Code Editor with Syntax Highlighting */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative bg-gradient-to-br from-black/95 to-red-950/10 rounded-b-2xl border border-red-900/30 border-t-0 overflow-hidden"
              >
                <div className="relative">
                  {/* Actual textarea */}
                  <textarea
                    ref={textareaRef}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-96 p-4 bg-transparent text-white font-mono text-sm resize-none focus:outline-none leading-6 relative"
                    placeholder="Write your Ruby code here..."
                    spellCheck={false}
                    style={{
                      fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                      tabSize: 2,
                    }}
                  />
                </div>
              </motion.div>

              {/* Output Console */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 bg-gradient-to-br from-black/95 to-red-950/10 rounded-2xl border border-red-900/30 overflow-hidden"
              >
                <div className="flex items-center justify-between p-4 border-b border-red-900/30">
                  <div className="flex items-center gap-3">
                    <Terminal className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Console Output</span>
                    {executionTime > 0 && <span className="text-sm text-gray-400">({executionTime}ms)</span>}
                  </div>
                  {(output || error) && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setOutput("")
                        setError("")
                      }}
                      className="px-3 py-1 bg-red-900/50 hover:bg-red-800/50 rounded text-sm transition-colors"
                    >
                      Clear
                    </motion.button>
                  )}
                </div>
                <div className="p-4 h-48 overflow-y-auto bg-black/30">
                  {error ? (
                    <div className="text-red-400 font-mono text-sm whitespace-pre-wrap">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="w-4 h-4" />
                        <span className="font-semibold">Execution Error:</span>
                      </div>
                      {error}
                    </div>
                  ) : output ? (
                    <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap">{output}</pre>
                  ) : (
                    <div className="text-gray-500 italic flex items-center gap-2">
                      <Terminal className="w-4 h-4" />
                      <span>Run your code to see the output here...</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-gradient-to-br from-black/90 to-red-950/20 rounded-2xl border border-red-900/30 shadow-lg shadow-red-900/10 p-6 space-y-6"
              >
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-red-500" />
                  Code Examples
                </h3>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {codeSnippets.map((snippet, index) => (
                    <motion.div
                      key={snippet.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      whileHover={{ scale: 1.02 }}
                      className="p-4 bg-black/50 rounded-lg border border-red-900/20 hover:border-red-700/40 transition-all cursor-pointer group"
                      onClick={() => loadSnippet(snippet)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-red-400 group-hover:text-red-300 transition-colors">
                          {snippet.title}
                        </h4>
                        <span className="text-xs px-2 py-1 bg-red-900/30 text-red-300 rounded">{snippet.category}</span>
                      </div>
                      <p className="text-sm text-gray-400 mb-3">{snippet.description}</p>
                      <div className="text-xs text-gray-500 font-mono bg-black/30 p-2 rounded overflow-hidden">
                        {snippet.code.split("\n").slice(0, 2).join("\n")}
                        {snippet.code.split("\n").length > 2 && "\n..."}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="p-4 bg-gradient-to-br from-red-950/30 to-black rounded-lg border border-red-800/30"
                >
                  <h4 className="font-semibold mb-3 text-red-400 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Opal Ruby Features
                  </h4>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      Ruby-to-JavaScript compilation
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      Full Ruby syntax support
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full" />
                      Object-oriented programming
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      Browser-native execution
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                      Fast compilation
                    </li>
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
