"use client"

import type React from "react"
import "./globals.css"
import Link from "next/link"
import Image from "next/image"
import { Github, Menu, X, Twitter, Linkedin, Mail, ChevronDown } from "lucide-react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import ScrollToTop from "@/components/scroll-to-top"

export default function ClientLayout({
  children,
  className,
}: Readonly<{
  children: React.ReactNode
  className?: string
}>) {
  return (
    <html lang="en">
      <body className={className}>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleCollapse = async () => {
    setIsAnimating(true)
    setTimeout(() => {
      setIsCollapsed(true)
      setIsAnimating(false)
    }, 800)
  }

  const handleExpand = () => {
    setIsCollapsed(false)
    setIsAnimating(false)
  }

  return (
    <>
      <AnimatePresence>
        {!isCollapsed && (
          <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
              scrolled
                ? "bg-black/10 backdrop-blur-3xl border-b border-white/10 shadow-2xl shadow-red-900/20"
                : "bg-black/5 backdrop-blur-2xl border-b border-white/5"
            }`}
            style={{
              backdropFilter: scrolled ? "blur(40px) saturate(180%)" : "blur(30px) saturate(150%)",
              WebkitBackdropFilter: scrolled ? "blur(40px) saturate(180%)" : "blur(30px) saturate(150%)",
            }}
          >
            <motion.div
              animate={isAnimating ? { opacity: 0, scale: 0.9, y: -20 } : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="container mx-auto px-4 sm:px-6"
            >
              <div className="flex items-center justify-between h-16 sm:h-20">
                <Link href="/" className="flex items-center gap-3 sm:gap-4 group">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-800/80 to-red-600/80 backdrop-blur-sm p-2 shadow-lg shadow-red-900/50 group-hover:shadow-red-900/70 transition-all duration-300 border border-white/10"
                  >
                    <Image src="/ruby-icon.png" alt="Ruby" fill className="object-contain p-1" />
                    <div className="absolute inset-0 rounded-xl bg-red-500/20 blur-md -z-10 group-hover:bg-red-500/30 transition-colors duration-300" />
                  </motion.div>
                  <motion.span
                    className="font-bold text-lg sm:text-2xl"
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-white">Ruby</span>
                    <span className="text-red-500">Mastery</span>
                  </motion.span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                  {[
                    { href: "/", label: "Home" },
                    { href: "/tutorials", label: "Tutorials" },
                    { href: "/about", label: "About Ruby" },
                    { href: "/community", label: "Community" },
                    { href: "/playground", label: "Playground" },
                  ].map((item) => (
                    <motion.div
                      key={item.href}
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link
                        href={item.href}
                        className="text-white/80 hover:text-white transition-colors duration-300 relative group py-2 px-1 text-sm lg:text-base font-medium"
                      >
                        {item.label}
                        <motion.div
                          className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300"
                          whileHover={{ width: "100%" }}
                        />
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="flex items-center gap-4">
                  <motion.button
                    onClick={handleCollapse}
                    whileHover={{ scale: 1.05, rotate: 180 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="hidden md:flex p-2 text-white/60 hover:text-red-400 transition-colors duration-300 rounded-lg backdrop-blur-sm bg-white/5 border border-white/10"
                    aria-label="Collapse navigation"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.button>

                  <div className="md:hidden">
                    <MobileMenu />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Floating Ruby Icon */}
      <AnimatePresence>
        {isCollapsed && (
          <motion.div
            initial={{ opacity: 0, scale: 0, x: -100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0, x: -100 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="fixed top-6 left-6 z-50"
          >
            <motion.button
              onClick={handleExpand}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-red-800/90 to-red-600/90 p-2 shadow-2xl shadow-red-900/50 hover:shadow-red-900/70 transition-all duration-300 backdrop-blur-2xl border border-white/20"
              style={{
                backdropFilter: "blur(20px) saturate(180%)",
                WebkitBackdropFilter: "blur(20px) saturate(180%)",
              }}
            >
              <Image src="/ruby-icon.png" alt="Ruby" fill className="object-contain p-1" />
              <div className="absolute inset-0 rounded-xl bg-red-500/20 blur-md -z-10" />
              <motion.div
                className="absolute inset-0 rounded-xl bg-red-400/10 blur-xl -z-20"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="p-3 text-white/80 hover:text-white transition-colors duration-300 rounded-lg backdrop-blur-sm bg-white/5 border border-white/10"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <Menu className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col"
            style={{
              background: "rgba(0, 0, 0, 0.3)",
              backdropFilter: "blur(40px) saturate(180%)",
              WebkitBackdropFilter: "blur(40px) saturate(180%)",
            }}
          >
            <div className="container mx-auto px-6">
              <div className="flex justify-end py-6">
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="p-3 text-white/80 hover:text-white transition-colors duration-300 rounded-lg backdrop-blur-sm bg-white/10 border border-white/20"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <motion.nav
                className="flex flex-col items-center gap-8 py-16"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
              >
                {[
                  { href: "/", label: "Home" },
                  { href: "/tutorials", label: "Tutorials" },
                  { href: "/about", label: "About Ruby" },
                  { href: "/community", label: "Community" },
                  { href: "/playground", label: "Playground" },
                ].map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * (index + 1), duration: 0.3 }}
                    whileHover={{ x: 10, scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href={item.href}
                      className="text-2xl sm:text-3xl font-bold text-white hover:text-red-400 transition-colors duration-300"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Footer() {
  return (
    <footer className="bg-gradient-to-t from-black via-red-950/20 to-black border-t border-red-900/30 py-16 sm:py-20 relative z-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 col-span-1 sm:col-span-2 lg:col-span-1"
          >
            <Link href="/" className="flex items-center gap-4 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-800 to-red-600 p-2 shadow-lg shadow-red-900/50"
              >
                <Image src="/ruby-icon.png" alt="Ruby" fill className="object-contain p-1" />
                <div className="absolute inset-0 rounded-xl bg-red-500/20 blur-md -z-10" />
              </motion.div>
              <span className="font-bold text-xl sm:text-2xl">
                <span className="text-white">Ruby</span>
                <span className="text-red-500">Mastery</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base max-w-sm">
              Your comprehensive resource for mastering the Ruby programming language. From beginner tutorials to
              advanced techniques.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Github, href: "https://github.com/ruby/ruby" },
                { icon: Twitter, href: "https://twitter.com/yukihiro_matz" },
                { icon: Linkedin, href: "#" },
                { icon: Mail, href: "mailto:contact@rubymastery.com" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-red-900/30 hover:bg-red-800 rounded-xl transition-colors duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {[
            {
              title: "Learn",
              links: [
                { href: "/tutorials", label: "Tutorials" },
                { href: "/about", label: "About Ruby" },
                { href: "/playground", label: "Code Playground" },
                { href: "/examples", label: "Code Examples" },
              ],
            },
            {
              title: "Community",
              links: [
                { href: "/community", label: "Join Community" },
                { href: "/events", label: "Events" },
                { href: "/contributors", label: "Contributors" },
                { href: "/newsletter", label: "Newsletter" },
              ],
            },
            {
              title: "Resources",
              links: [
                { href: "https://www.ruby-lang.org/", label: "Ruby Official", external: true },
                { href: "https://rubyonrails.org/", label: "Ruby on Rails", external: true },
                { href: "https://rubygems.org/", label: "RubyGems", external: true },
                { href: "https://www.ruby-toolbox.com/", label: "Ruby Toolbox", external: true },
              ],
            },
          ].map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * (sectionIndex + 1) }}
              className="space-y-6"
            >
              <h3 className="font-bold text-lg sm:text-xl">{section.title}</h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                      <Link
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-sm sm:text-base"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="border-t border-red-900/30 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-500 text-sm sm:text-base text-center sm:text-left">
            © {new Date().getFullYear()} RubyMastery. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-8 flex-wrap justify-center">
            {["Privacy Policy", "Terms of Service", "Contact"].map((item) => (
              <motion.div key={item} whileHover={{ y: -1 }} transition={{ duration: 0.2 }}>
                <Link
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors duration-300 text-sm sm:text-base"
                >
                  {item}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
