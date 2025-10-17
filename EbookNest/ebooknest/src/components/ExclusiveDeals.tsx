'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Clock, Tag, Users, Zap } from 'lucide-react'

export default function ExclusiveDeals() {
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
      title: 'Nursing Bundle Pack',
      description: 'Complete nursing textbooks + test banks',
      originalPrice: 299,
      salePrice: 149,
      studentsBought: 234,
      savings: 50
    },
    {
      title: 'Business Essentials',
      description: 'MBA core textbooks collection',
      originalPrice: 399,
      salePrice: 199,
      studentsBought: 189,
      savings: 50
    },
    {
      title: 'STEM Super Pack',
      description: 'Engineering & Science textbooks',
      originalPrice: 499,
      salePrice: 249,
      studentsBought: 156,
      savings: 50
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-deep-blue/5 to-teal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-2 rounded-full mb-4">
            <Zap className="h-4 w-4" />
            <span className="text-sm font-semibold">LIMITED TIME OFFER</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">
            Exclusive <span className="gradient-text">Student Deals</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Save up to 50% on premium textbook bundles. Limited quantities available!
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Clock className="h-5 w-5 text-red-500" />
              <span className="text-lg font-semibold text-red-500">Deal Ends In:</span>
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

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {deals.map((deal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden card-hover"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6">
                <div className="flex items-center justify-between mb-2">
                  <Tag className="h-6 w-6" />
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                    {deal.savings}% OFF
                  </span>
                </div>
                <h3 className="text-xl font-bold font-poppins mb-1">{deal.title}</h3>
                <p className="text-white/90 text-sm">{deal.description}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-3xl font-bold gradient-text">
                      ${deal.salePrice}
                    </span>
                    <span className="text-lg text-gray-500 line-through ml-2">
                      ${deal.originalPrice}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600 dark:text-gray-400">You save</div>
                    <div className="text-xl font-bold text-green-600 dark:text-green-400">
                      ${deal.originalPrice - deal.salePrice}
                    </div>
                  </div>
                </div>

                {/* Students Bought */}
                <div className="flex items-center space-x-2 mb-6">
                  <Users className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {deal.studentsBought} students bought this
                  </span>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal rounded-full" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Instant digital delivery
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal rounded-full" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Lifetime access
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal rounded-full" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      30-day money back
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  href="/deals"
                  className="btn-primary w-full text-center block"
                >
                  Claim Your Deal
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center space-x-3">
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold gradient-text">15,000+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Happy Students</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                <Tag className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold gradient-text">$2.5M+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Student Savings</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                <Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold gradient-text">50,000+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Books Delivered</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}