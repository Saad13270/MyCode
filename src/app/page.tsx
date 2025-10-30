"use client"

import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import { motion } from 'framer-motion'
import { Cloud, Shield, Brain, GitBranch, Palette, Database, Network, Users, ArrowRight, CheckCircle, Star } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const services = [
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'Scalable and secure cloud solutions tailored to your business needs',
    href: '/services/cloud-infrastructure',
    color: '#FBBF24'
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Advanced security solutions to protect your digital assets',
    href: '/services/cybersecurity',
    color: '#10B981'
  },
  {
    icon: Brain,
    title: 'AI & Automation',
    description: 'Intelligent automation and AI-powered solutions for efficiency',
    href: '/services/ai-and-automation',
    color: '#8B5CF6'
  },
  {
    icon: GitBranch,
    title: 'DevOps Solutions',
    description: 'Streamline development with modern DevOps practices',
    href: '/services/devops',
    color: '#F59E0B'
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, user-centric designs that drive engagement',
    href: '/services/ui-ux-design',
    color: '#10B981'
  },
  {
    icon: Database,
    title: 'Data Engineering',
    description: 'Transform raw data into actionable business insights',
    href: '/services/data-engineering',
    color: '#FBBF24'
  },
  {
    icon: Network,
    title: 'Networking',
    description: 'Robust network infrastructure for seamless connectivity',
    href: '/services/networking',
    color: '#10B981'
  },
  {
    icon: Users,
    title: 'Consulting Services',
    description: 'Expert guidance to navigate your digital transformation',
    href: '/services/consulting-services',
    color: '#F59E0B'
  }
]

const testimonials = [
  {
    name: 'Ahmed Rahman',
    role: 'CTO, TechCorp',
    content: '9NineSolution transformed our infrastructure. Their cloud solutions reduced our costs by 40% while improving performance.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'CEO, 9NineSolution Inc',
    content: 'Leading this incredible team has been a privilege. Our mission is to deliver cutting-edge solutions that truly make a difference for our clients.',
    rating: 5
  },
  {
    name: 'Sarah Johnson',
    role: 'Director of IT, GlobalTech',
    content: 'Their cybersecurity expertise gave us peace of mind. Professional, thorough, and highly recommended.',
    rating: 5
  }
]

const stats = [
  { number: '500+', label: 'Projects Completed' },
  { number: '150+', label: 'Happy Clients' },
  { number: '50+', label: 'Team Members' },
  { number: '15+', label: 'Years Experience' }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0F1F]">
      <Navbar />
      <HeroSection />

      {/* Stats Section */}
      <section className="py-20 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#FBBF24] to-[#10B981] bg-clip-text text-transparent mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-[#FBBF24] to-[#10B981] bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive IT solutions designed to accelerate your business growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={service.href}>
                  <Card className="bg-[#141B2E] border-white/10 p-6 h-full hover:border-[#FBBF24]/50 transition-all duration-300 group cursor-pointer">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="w-14 h-14 rounded-lg flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${service.color}20` }}
                    >
                      <service.icon size={28} style={{ color: service.color }} />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-[#FBBF24] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 mb-4">{service.description}</p>
                    <div className="flex items-center text-[#FBBF24] font-medium group-hover:gap-2 transition-all">
                      Learn More
                      <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#141B2E]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why Choose <span className="bg-gradient-to-r from-[#FBBF24] to-[#10B981] bg-clip-text text-transparent">9NineSolution</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6">
                We're not just another IT company. We're your strategic partner in digital transformation, 
                committed to delivering innovative solutions that drive real business value.
              </p>
              <div className="space-y-4">
                {[
                  'Industry-leading expertise across multiple domains',
                  'Cutting-edge technology and best practices',
                  '24/7 support and dedicated account management',
                  'Proven track record of successful implementations'
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="text-[#10B981] flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-300">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop"
                alt="Technology"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F] to-transparent rounded-lg" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="bg-gradient-to-r from-[#FBBF24] to-[#10B981] bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Trusted by industry leaders worldwide
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-[#141B2E] border-white/10 p-6 h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={18} className="fill-[#FBBF24] text-[#FBBF24]" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#FBBF24] to-[#10B981] rounded-full flex items-center justify-center text-[#0A0F1F] font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.role}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#FBBF24] to-[#10B981]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0A0F1F]">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-[#0A0F1F]/80 mb-8">
              Let's discuss how we can help you achieve your technology goals
            </p>
            <Button
              asChild
              size="lg"
              className="bg-[#0A0F1F] text-white hover:bg-[#141B2E] font-semibold px-8 py-6 text-lg"
            >
              <Link href="/contact">
                Get in Touch
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
      <FloatingContactButton />
    </div>
  )
}