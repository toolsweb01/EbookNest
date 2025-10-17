'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BookOpen, Zap, Shield, Globe, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 animated-gradient opacity-10" />
      
      {/* Floating Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-teal/20 rounded-full blur-xl"
          animate={{ 
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-deep-blue/20 rounded-full blur-xl"
          animate={{ 
            x: [0, -80, 0],
            y: [0, -60, 0],
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-4xl md:text-6xl font-bold font-poppins leading-tight">
                Empowering Students with
                <span className="gradient-text"> Affordable Knowledge</span>
              </h1>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
                Access verified eBooks, Test Banks, and Study Guides instantly — 
                pay with USDT and save up to 80% on textbooks.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/shop"
                  className="btn-primary inline-flex items-center justify-center space-x-2"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                
                <Link
                  href="/deals"
                  className="btn-secondary inline-flex items-center justify-center space-x-2"
                >
                  <span>View Deals</span>
                  <Zap className="h-5 w-5" />
                </Link>
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-teal/10 rounded-lg">
                  <Zap className="h-6 w-6 text-teal" />
                </div>
                <div>
                  <h3 className="font-semibold">Instant Delivery</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Get books in seconds</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-deep-blue/10 rounded-lg">
                  <Shield className="h-6 w-6 text-deep-blue" />
                </div>
                <div>
                  <h3 className="font-semibold">Secure Payments</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">USDT & Crypto accepted</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-teal/10 rounded-lg">
                  <Globe className="h-6 w-6 text-teal" />
                </div>
                <div>
                  <h3 className="font-semibold">Global Access</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Students worldwide</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-deep-blue/10 rounded-lg">
                  <BookOpen className="h-6 w-6 text-deep-blue" />
                </div>
                <div>
                  <h3 className="font-semibold">15,000+ Books</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Verified content</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-deep-blue/20 to-teal/20 rounded-3xl blur-3xl" />
              <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  {/* Book Cards */}
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-deep-blue to-blue-600 rounded-xl p-4 text-white">
                      <BookOpen className="h-8 w-8 mb-2" />
                      <h4 className="font-semibold text-sm">Business Strategy</h4>
                      <p className="text-xs opacity-80">$24.99</p>
                    </div>
                    <div className="bg-gradient-to-br from-teal to-cyan-600 rounded-xl p-4 text-white">
                      <Zap className="h-8 w-8 mb-2" />
                      <h4 className="font-semibold text-sm">Nursing Guide</h4>
                      <p className="text-xs opacity-80">$19.99</p>
                    </div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-4 text-white">
                      <Shield className="h-8 w-8 mb-2" />
                      <h4 className="font-semibold text-sm">Data Science</h4>
                      <p className="text-xs opacity-80">$29.99</p>
                    </div>
                    <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-4 text-white">
                      <Globe className="h-8 w-8 mb-2" />
                      <h4 className="font-semibold text-sm">Psychology</h4>
                      <p className="text-xs opacity-80">$22.99</p>
                    </div>
                  </div>
                </div>
                
                {/* Stats */}
                <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold gradient-text">15K+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Students</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold gradient-text">80%</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Savings</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold gradient-text">4.9★</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}