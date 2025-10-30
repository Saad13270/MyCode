"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export default function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-[#0A0F1F] rounded-full p-4 shadow-2xl hover:shadow-[#FBBF24]/50 transition-shadow"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MessageCircle size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>

      {/* Chat Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-8 w-96 max-w-[calc(100vw-4rem)] bg-[#141B2E] rounded-2xl shadow-2xl border border-white/10 overflow-hidden z-40"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#FBBF24] to-[#10B981] p-4">
              <h3 className="text-[#0A0F1F] font-semibold text-lg">Quick Contact</h3>
              <p className="text-[#0A0F1F]/80 text-sm">We'll get back to you shortly</p>
            </div>

            {/* Form */}
            <div className="p-6 space-y-4">
              <Input
                placeholder="Your Name"
                className="bg-[#0A0F1F] border-white/10 text-white placeholder:text-gray-500"
              />
              <Input
                type="email"
                placeholder="Your Email"
                className="bg-[#0A0F1F] border-white/10 text-white placeholder:text-gray-500"
              />
              <Textarea
                placeholder="Your Message"
                rows={4}
                className="bg-[#0A0F1F] border-white/10 text-white placeholder:text-gray-500 resize-none"
              />
              <Button className="w-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#FBBF24] text-[#0A0F1F]">
                <Send size={16} className="mr-2" />
                Send Message
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}