'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, Tag, Users, Zap, ShoppingCart, BookOpen } from 'lucide-react'

export default function DealsPage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const deals = [
    {
      id: '1',
      title: 'Nursing Bundle Pack',
      description: 'Complete nursing textbooks + test banks',
      originalPrice: 299,
      salePrice: 149,
      studentsBought: 234,
      savings: 50,
      books: [
        { title: 'Nursing Fundamentals', author: 'Prof. Maria Rodriguez' },
        { title: 'Anatomy & Physiology', author: 'Dr. James Wilson' },
        { title: 'Pharmacology for Nurses', author: 'Dr. Lisa Chen' },
        { title: 'Medical-Surgical Nursing', author: 'Prof. Sarah Davis' }
      ],
      features: [
        '4 Complete Textbooks',
        '500+ Practice Questions',
        'Digital Flashcards',
        'Lifetime Access',
        '30-Day Guarantee'
      ]
    },
    {
      id: '2',
      title: 'Business Essentials',
      description: 'MBA core textbooks collection',
      originalPrice: 399,
      salePrice: 199,
      studentsBought: 189,
      savings: 50,
      books: [
        { title: 'Advanced Business Strategy', author: 'Dr. Sarah Johnson' },
        { title: 'Financial Accounting', author: 'Prof. Lisa Anderson' },
        { title: 'Marketing Management', author: 'Dr. Michael Brown' },
        { title: 'Operations Management', author: 'Prof. David Lee' }
      ],
      features: [
        '4 MBA Textbooks',
        'Case Studies Included',
        'PowerPoint Slides',
        'Lifetime Access',
        '30-Day Guarantee'
      ]
    },
    {
      id: '3',
      title: 'STEM Super Pack',
      description: 'Engineering & Science textbooks',
      originalPrice: 499,
      salePrice: 249,
      studentsBought: 156,
      savings: 50,
      books: [
        { title: 'Calculus & Analytical Geometry', author: 'Dr. Robert Kim' },
        { title: 'Physics for Engineers', author: 'Prof. Anna Martinez' },
        { title: 'Chemistry Fundamentals', author: 'Dr. Thomas White' },
        { title: 'Programming in Python', author: 'Prof. Kevin Zhang' }
      ],
      features: [
        '4 STEM Textbooks',
        'Problem Solutions',
        'Code Examples',
        'Lifetime Access',
        '30-Day Guarantee'
      ]
    }
  ]

  const flashDeals = [
    {
      id: '1',
      title: 'Psychology Today',
      originalPrice: 89,
      salePrice: 29,
      discount: 67,
      timeLeft: '2h 15m'
    },
    {
      id: '2',
      title: 'History of Art',
      originalPrice: 79,
      salePrice: 24,
      discount: 70,
      timeLeft: '4h 32m'
    },
    {
      id: '3',
      title: 'Statistics Made Easy',
      originalPrice: 99,
      salePrice: 34,
      discount: 66,
      timeLeft: '6h 18m'
    },
    {
      id: '4',
      title: 'Biology Lab Manual',
      originalPrice: 69,
      salePrice: 19,
      discount: 72,
      timeLeft: '8h 45m'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-2 rounded-full mb-4">
            <Zap className="h-4 w-4" />
            <span className="text-sm font-semibold">LIMITED TIME OFFERS</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold font-poppins mb-4">
            Exclusive <span className="gradient-text">Student Deals</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Save up to 70% on premium textbook bundles. Limited quantities available - grab them before they're gone!
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Clock className="h-5 w-5 text-red-500" />
              <span className="text-lg font-semibold text-red-500">Main Sale Ends In:</span>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="text-center">
                  <div className="bg-gradient-to-br from-deep-blue to-teal text-white rounded-lg p-4 min-w-[80px]">
                    <div className="text-2xl font-bold">{value.toString().padStart(2, '0')}</div>
                    <div className="text-xs uppercase tracking-wide opacity-80">
                      {unit}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Deals */}
        <div className="space-y-16 mb-16">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Left Side - Deal Info */}
                <div className="p-8 lg:p-12">
                  <div className="flex items-center space-x-2 mb-4">
                    <Tag className="h-5 w-5 text-red-500" />
                    <span className="bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-3 py-1 rounded-full text-sm font-semibold">
                      {deal.savings}% OFF BUNDLE
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold font-poppins mb-3">
                    {deal.title}
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {deal.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div>
                      <span className="text-4xl font-bold gradient-text">
                        ${deal.salePrice}
                      </span>
                      <span className="text-xl text-gray-500 line-through ml-3">
                        ${deal.originalPrice}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 dark:text-gray-400">You save</div>
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                        ${deal.originalPrice - deal.salePrice}
                      </div>
                    </div>
                  </div>

                  {/* Students Bought */}
                  <div className="flex items-center space-x-2 mb-6">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {deal.studentsBought} students bought this bundle
                    </span>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    <h4 className="font-semibold text-gray-900 dark:text-white">What's Included:</h4>
                    {deal.features.map((feature, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-teal rounded-full" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/deals/${deal.id}`}
                    className="btn-primary w-full text-center block"
                  >
                    Claim Bundle Deal
                  </Link>
                </div>

                {/* Right Side - Books Preview */}
                <div className="bg-gradient-to-br from-deep-blue/5 to-teal/5 p-8 lg:p-12">
                  <h3 className="font-semibold mb-6 text-gray-900 dark:text-white">
                    Books in this bundle:
                  </h3>
                  
                  <div className="space-y-4">
                    {deal.books.map((book, i) => (
                      <div key={i} className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-700 rounded-lg">
                        <div className="w-12 h-16 bg-gradient-to-br from-deep-blue to-teal rounded flex items-center justify-center text-white text-xs font-bold">
                          PDF
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1">{book.title}</h4>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{book.author}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Flash Deals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold font-poppins mb-4">
              Flash <span className="gradient-text">Deals</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Limited time offers - grab them before they're gone!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashDeals.map((deal, index) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden card-hover"
              >
                <div className="relative">
                  <div className="h-32 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-white" />
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      {deal.discount}% OFF
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold mb-3">{deal.title}</h3>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xl font-bold gradient-text">
                        ${deal.salePrice}
                      </span>
                      <span className="text-sm text-gray-500 line-through ml-2">
                        ${deal.originalPrice}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{deal.timeLeft}</span>
                    </div>
                  </div>

                  <Link
                    href={`/flash-deals/${deal.id}`}
                    className="btn-secondary w-full text-center text-sm py-2 block"
                  >
                    Grab Deal
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">$2.5M+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Student Savings</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">15,000+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Happy Students</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">50,000+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Books Delivered</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">4.9★</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Average Rating</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}