import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import ClientLayout from "./ClientLayout"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Ruby Mastery - Learn Ruby Programming",
  description:
    "A comprehensive resource for learning the Ruby programming language with tutorials, guides, and community resources",
  keywords: "Ruby, programming, tutorials, web development, Rails, coding",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <ClientLayout className={poppins.className}>{children}</ClientLayout>
}
