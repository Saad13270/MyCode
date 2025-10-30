"use client"

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import * as Select from '@radix-ui/react-select'

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      details: 'info.9ninesolution@gmail.com',
      link: 'mailto:info.9ninesolution@gmail.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '03405030768',
      link: 'tel:03405030768'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: 'Manassas VA 20111, USA',
      link: 'https://maps.google.com'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon-Fri: 9AM - 6PM EST',
      link: null
    }
  ]

  return (
    <div className="min-h-screen bg-[#0A0F1F]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-block mb-6"
            >
              <span className="bg-[#FBBF24]/20 text-[#FBBF24] px-4 py-2 rounded-full text-sm font-semibold border border-[#FBBF24]/30">
                Get In Touch
              </span>
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Let's Build Something <span className="bg-gradient-to-r from-[#FBBF24] to-[#10B981] bg-clip-text text-transparent">Amazing</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Have a project in mind? We'd love to hear about it. Let's discuss how we can help transform your business.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Card className="bg-[#141B2E] border-white/10 p-8">
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <Label htmlFor="name" className="text-gray-300 mb-2 block">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          required
                          placeholder="John Doe"
                          className="bg-[#0A0F1F] border-white/10 text-white placeholder:text-gray-500"
                        />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <Label htmlFor="email" className="text-gray-300 mb-2 block">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          placeholder="john@company.com"
                          className="bg-[#0A0F1F] border-white/10 text-white placeholder:text-gray-500"
                        />
                      </motion.div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <Label htmlFor="phone" className="text-gray-300 mb-2 block">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          className="bg-[#0A0F1F] border-white/10 text-white placeholder:text-gray-500"
                        />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        <Label htmlFor="company" className="text-gray-300 mb-2 block">
                          Company
                        </Label>
                        <Input
                          id="company"
                          placeholder="Your Company"
                          className="bg-[#0A0F1F] border-white/10 text-white placeholder:text-gray-500"
                        />
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <Label htmlFor="service" className="text-gray-300 mb-2 block">
                        Service Interested In *
                      </Label>
                      <Select.Root required>
                        <Select.Trigger className="w-full bg-[#0A0F1F] border border-white/10 text-white rounded-md px-3 py-2 text-left flex items-center justify-between">
                          <Select.Value placeholder="Select a service" />
                          <Select.Icon>
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </Select.Icon>
                        </Select.Trigger>
                        <Select.Portal>
                          <Select.Content className="bg-[#141B2E] border border-white/10 rounded-md shadow-xl overflow-hidden">
                            <Select.Viewport className="p-1">
                              <Select.Item value="cloud" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>Cloud Infrastructure</Select.ItemText>
                              </Select.Item>
                              <Select.Item value="security" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>Cybersecurity</Select.ItemText>
                              </Select.Item>
                              <Select.Item value="ai" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>AI & Automation</Select.ItemText>
                              </Select.Item>
                              <Select.Item value="devops" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>DevOps Solutions</Select.ItemText>
                              </Select.Item>
                              <Select.Item value="design" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>UI/UX Design</Select.ItemText>
                              </Select.Item>
                              <Select.Item value="data" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>Data Engineering</Select.ItemText>
                              </Select.Item>
                              <Select.Item value="network" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>Networking</Select.ItemText>
                              </Select.Item>
                              <Select.Item value="consulting" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>Consulting Services</Select.ItemText>
                              </Select.Item>
                              <Select.Item value="other" className="text-white px-3 py-2 cursor-pointer hover:bg-[#FBBF24]/20 rounded outline-none">
                                <Select.ItemText>Other</Select.ItemText>
                              </Select.Item>
                            </Select.Viewport>
                          </Select.Content>
                        </Select.Portal>
                      </Select.Root>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                    >
                      <Label htmlFor="message" className="text-gray-300 mb-2 block">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        required
                        rows={6}
                        placeholder="Tell us about your project..."
                        className="bg-[#0A0F1F] border-white/10 text-white placeholder:text-gray-500 resize-none"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 }}
                    >
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#FBBF24] text-[#0A0F1F] font-semibold py-6 text-lg"
                      >
                        {isSubmitting ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Send size={20} />
                          </motion.div>
                        ) : (
                          <>
                            <Send size={20} className="mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                      className="w-20 h-20 bg-[#10B981]/20 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <CheckCircle size={40} className="text-[#10B981]" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Sent Successfully!</h3>
                    <p className="text-gray-400 mb-6">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#FBBF24] text-[#0A0F1F]"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                )}
              </Card>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Card className="bg-[#141B2E] border-white/10 p-6 hover:border-[#FBBF24]/50 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#FBBF24]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon size={24} className="text-[#FBBF24]" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold mb-1">{info.title}</h3>
                        {info.link ? (
                          <a
                            href={info.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-[#FBBF24] transition-colors"
                          >
                            {info.details}
                          </a>
                        ) : (
                          <p className="text-gray-400">{info.details}</p>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#141B2E]/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Visit Our <span className="bg-gradient-to-r from-[#FBBF24] to-[#10B981] bg-clip-text text-transparent">Office</span>
            </h2>
            <p className="text-xl text-gray-400">
              We're located in Manassas, Virginia
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Map Placeholder - Replace with actual map integration */}
            <div className="relative h-[500px] bg-[#141B2E] flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d98933.85649933928!2d-77.56847547363282!3d38.75071199999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b6506b48e03ea1%3A0xda3e81bb0728e80a!2sManassas%2C%20VA%2020111!5e0!3m2!1sen!2sus!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked <span className="bg-gradient-to-r from-[#FBBF24] to-[#10B981] bg-clip-text text-transparent">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: "What is your typical project timeline?",
                a: "Project timelines vary based on scope and complexity. Most projects range from 6-12 weeks, but we'll provide a detailed timeline during our initial consultation."
              },
              {
                q: "Do you offer ongoing support and maintenance?",
                a: "Yes! We offer comprehensive support packages including 24/7 monitoring, regular updates, and dedicated account management."
              },
              {
                q: "What industries do you serve?",
                a: "We work across all industries including finance, healthcare, e-commerce, manufacturing, and more. Our solutions are tailored to your specific industry needs."
              },
              {
                q: "How do you ensure project success?",
                a: "We use agile methodologies, maintain transparent communication, set clear milestones, and provide regular progress updates throughout the project lifecycle."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-[#141B2E] border-white/10 p-6">
                  <h3 className="text-white font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-gray-400">{faq.a}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}