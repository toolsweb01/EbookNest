'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      toast.success('Welcome to EbookNest! Check your email for exclusive deals.')
      setEmail('')
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <section className="py-20 bg-gradient-to-br from-deep-blue to-teal">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Icon */}
          <div className="flex justify-center">
            <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
              <Mail className="h-12 w-12 text-white" />
            </div>
          </div>

          {/* Header */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white">
              Join 10,000+ Students Saving on eBooks
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Get exclusive deals, early access to new books, and study tips delivered to your inbox.
            </p>
          </div>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50"
                  required
                />
              </div>
              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center space-x-2 bg-white text-deep-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-deep-blue border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Subscribe</span>
                    <Send className="h-5 w-5" />
                  </>
                )}
              </motion.button>
            </div>
          </form>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm">Exclusive Deals</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm">Early Access</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm">Study Tips</span>
            </div>
          </div>

          {/* Privacy Notice */}
          <p className="text-sm text-white/70">
            No spam, unsubscribe at any time. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  )
}