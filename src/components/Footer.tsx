"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Facebook } from 'lucide-react'
import Image from 'next/image'

export default function Footer() {
  const services = [
    'Cloud Infrastructure',
    'Cybersecurity',
    'AI & Automation',
    'DevOps Solutions',
    'Digital Design',
    'Data Engineering',
    'Networking',
    'Consulting'
  ]

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '/contact' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <footer className="bg-[#0A0F1F] border-t border-white/10">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center space-x-3 mb-4">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/LOGO-1761816541632.png?width=8000&height=8000&resize=contain"
                alt="9NineSolution Logo"
                width={40}
                height={40}
                className="object-contain"
              />
              <span className="text-lg font-bold bg-gradient-to-r from-[#FBBF24] to-[#10B981] bg-clip-text text-transparent">9NineSolution</span>
            </div>
            <p className="text-gray-400 mb-4">
              Next-generation IT solutions for modern businesses. Transforming ideas into reality with cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1, color: '#FBBF24' }}
                href="#"
                className="text-gray-400 hover:text-[#FBBF24] transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: '#FBBF24' }}
                href="#"
                className="text-gray-400 hover:text-[#FBBF24] transition-colors"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: '#FBBF24' }}
                href="#"
                className="text-gray-400 hover:text-[#FBBF24] transition-colors"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: '#FBBF24' }}
                href="#"
                className="text-gray-400 hover:text-[#FBBF24] transition-colors"
              >
                <Facebook size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-[#FBBF24] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.slice(0, 4).map((service) => (
                <li key={service}>
                  <Link 
                    href={`/services/${service.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')}`}
                    className="text-gray-400 hover:text-[#FBBF24] transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-400">
                <Mail size={20} className="mt-1 text-[#FBBF24]" />
                <span>info.9ninesolution@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400">
                <Phone size={20} className="mt-1 text-[#10B981]" />
                <span>03405030768</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin size={20} className="mt-1 text-[#FBBF24]" />
                <span>Manassas VA 20111, USA</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="pt-8 border-t border-white/10 text-center text-gray-400"
        >
          <p>&copy; {new Date().getFullYear()} 9NineSolution Inc. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </footer>
  )
}