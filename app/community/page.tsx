"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Users, MessageCircle, Calendar, Github, Twitter, Globe, Heart, Award } from "lucide-react"
import ParticleBackground from "@/components/particle-background"

export default function Community() {
  const communityStats = [
    { icon: <Users className="w-6 h-6" />, number: "50,000+", label: "Members" },
    { icon: <MessageCircle className="w-6 h-6" />, number: "10,000+", label: "Discussions" },
    { icon: <Calendar className="w-6 h-6" />, number: "100+", label: "Events" },
    { icon: <Award className="w-6 h-6" />, number: "500+", label: "Contributors" },
  ]

  const events = [
    {
      title: "Ruby Conference 2025",
      date: "June 15-17, 2025",
      location: "San Francisco, CA",
      type: "Conference",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Ruby Meetup: Advanced Patterns",
      date: "June 5, 2025",
      location: "Online",
      type: "Meetup",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Rails Workshop",
      date: "June 10, 2025",
      location: "New York, NY",
      type: "Workshop",
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  const contributors = [
    {
      name: "Yukihiro Matsumoto",
      role: "Creator of Ruby",
      avatar: "/placeholder.svg?height=80&width=80",
      contributions: "Ruby Language",
    },
    {
      name: "David Heinemeier Hansson",
      role: "Creator of Rails",
      avatar: "/placeholder.svg?height=80&width=80",
      contributions: "Ruby on Rails",
    },
    {
      name: "Aaron Patterson",
      role: "Ruby Core Team",
      avatar: "/placeholder.svg?height=80&width=80",
      contributions: "Performance & Security",
    },
    {
      name: "Koichi Sasada",
      role: "Ruby Core Team",
      avatar: "/placeholder.svg?height=80&width=80",
      contributions: "Ruby VM",
    },
  ]

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <ParticleBackground />

      {/* Header */}
      <section className="relative z-10 pt-24 pb-12 bg-gradient-to-b from-black to-red-950/30">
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
                className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-red-800 to-red-600 p-3 shadow-lg shadow-red-900/30"
                whileHover={{ scale: 1.1 }}
              >
                <Image src="/ruby-icon.png" alt="Ruby" fill className="object-contain p-1" />
              </motion.div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Ruby <span className="text-red-600">Community</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-300">
              Join a passionate community of Ruby developers from around the world
            </p>
          </motion.div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {communityStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="text-center bg-gradient-to-br from-black/80 to-red-950/20 p-6 rounded-2xl border border-red-900/30 hover:border-red-700/50 transition-all duration-300"
              >
                <motion.div className="mb-3 flex justify-center text-red-500" whileHover={{ scale: 1.2, rotate: 5 }}>
                  {stat.icon}
                </motion.div>
                <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Community */}
      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Connect with <span className="text-red-600">Fellow Rubyists</span>
            </h2>
            <p className="text-gray-400 text-lg">Choose your preferred platform to join our community</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Github className="w-8 h-8" />,
                title: "GitHub",
                description: "Contribute to Ruby projects and collaborate on open source code",
                link: "https://github.com/ruby/ruby",
                color: "from-gray-700 to-gray-600",
              },
              {
                icon: <Twitter className="w-8 h-8" />,
                title: "Twitter",
                description: "Follow Ruby news, tips, and connect with developers worldwide",
                link: "https://twitter.com/yukihiro_matz",
                color: "from-blue-700 to-blue-600",
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Ruby Forum",
                description: "Join discussions, ask questions, and share your Ruby knowledge",
                link: "https://www.ruby-lang.org/en/community/",
                color: "from-red-700 to-red-600",
              },
            ].map((platform, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <Link href={platform.link} target="_blank" rel="noopener noreferrer">
                  <div className="bg-gradient-to-br from-black/80 to-red-950/20 p-8 rounded-2xl border border-red-900/30 hover:border-red-700/50 transition-all duration-300 shadow-lg shadow-red-900/10 hover:shadow-red-900/20 h-full">
                    <motion.div
                      className={`mb-6 p-4 bg-gradient-to-br ${platform.color} rounded-xl w-fit shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {platform.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-red-400 transition-colors">
                      {platform.title}
                    </h3>
                    <p className="text-gray-400">{platform.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="relative z-10 py-16 bg-gradient-to-b from-transparent via-red-950/10 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Upcoming <span className="text-red-600">Events</span>
            </h2>
            <p className="text-gray-400 text-lg">Don't miss these exciting Ruby community events</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-gradient-to-br from-black/80 to-red-950/20 rounded-2xl overflow-hidden border border-red-900/30 hover:border-red-700/50 transition-all duration-300 shadow-lg shadow-red-900/10 hover:shadow-red-900/20"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform hover:scale-110 duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-red-600 rounded-full text-xs font-semibold">
                    {event.type}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <div className="flex items-center gap-2 text-red-400 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{event.date}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{event.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contributors */}
      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet the <span className="text-red-600">Contributors</span>
            </h2>
            <p className="text-gray-400 text-lg">The amazing people who make Ruby possible</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contributors.map((contributor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="text-center bg-gradient-to-br from-black/80 to-red-950/20 p-6 rounded-2xl border border-red-900/30 hover:border-red-700/50 transition-all duration-300 shadow-lg shadow-red-900/10"
              >
                <motion.div className="mb-4 flex justify-center" whileHover={{ scale: 1.1 }}>
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-3 border-red-600/30">
                    <Image
                      src={contributor.avatar || "/placeholder.svg"}
                      alt={contributor.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </motion.div>
                <h3 className="font-bold text-lg mb-1">{contributor.name}</h3>
                <p className="text-red-400 text-sm mb-2">{contributor.role}</p>
                <p className="text-gray-400 text-xs">{contributor.contributions}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto bg-gradient-to-br from-red-950/30 via-black to-red-900/20 p-12 rounded-3xl border border-red-800/30 shadow-2xl shadow-red-900/20 text-center"
          >
            <motion.div className="mb-6 flex justify-center" whileHover={{ scale: 1.1, rotate: 5 }}>
              <div className="p-4 bg-gradient-to-br from-red-800 to-red-600 rounded-2xl shadow-lg shadow-red-900/30">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join?</h3>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Become part of the Ruby community today. Share your knowledge, learn from others, and help shape the
              future of Ruby.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-red-900/30"
              >
                Join Community
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-black/50 border border-red-800 hover:border-red-600 hover:bg-red-900/20 rounded-xl font-semibold transition-all duration-300"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
