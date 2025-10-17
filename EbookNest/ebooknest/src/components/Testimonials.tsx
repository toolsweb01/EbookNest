'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { Testimonial } from '@/types'

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    avatar: '/api/placeholder/100/100',
    rating: 5,
    review: 'EbookNest saved me over $500 this semester! The books are exactly what I needed and the instant delivery is amazing.',
    course: 'Business Administration',
    date: '2024-03-15'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    avatar: '/api/placeholder/100/100',
    rating: 5,
    review: 'As a nursing student, I need reliable textbooks. EbookNest provides verified content at unbeatable prices.',
    course: 'Nursing Program',
    date: '2024-03-10'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    avatar: '/api/placeholder/100/100',
    rating: 5,
    review: 'The quality is outstanding and the USDT payment option makes it so convenient for international students like me.',
    course: 'Computer Science',
    date: '2024-03-08'
  },
  {
    id: '4',
    name: 'David Thompson',
    avatar: '/api/placeholder/100/100',
    rating: 5,
    review: 'I was skeptical at first, but the books are legitimate and the savings are real. Highly recommend!',
    course: 'Engineering',
    date: '2024-03-05'
  },
  {
    id: '5',
    name: 'Jessica Park',
    avatar: '/api/placeholder/100/100',
    rating: 5,
    review: 'Customer service is excellent and the book selection covers all my psychology courses perfectly.',
    course: 'Psychology',
    date: '2024-03-03'
  },
  {
    id: '6',
    name: 'Alex Johnson',
    avatar: '/api/placeholder/100/100',
    rating: 5,
    review: 'The bundle deals are incredible! Got all my textbooks for the semester in one purchase.',
    course: 'MBA Program',
    date: '2024-03-01'
  }
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">
            What <span className="gradient-text">Students</span> Say
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Join thousands of students who are already saving money and getting quality education materials.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 card-hover"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-4">
                <Quote className="h-8 w-8 text-teal/20" />
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
              </div>

              {/* Review */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                "{testimonial.review}"
              </p>

              {/* Student Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-deep-blue to-teal rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.course}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {new Date(testimonial.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <div className="text-3xl font-bold gradient-text mb-2">4.9</div>
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 text-yellow-400 fill-current"
                />
              ))}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Average Rating</div>
          </div>
          
          <div>
            <div className="text-3xl font-bold gradient-text mb-2">15,000+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Happy Students</div>
          </div>
          
          <div>
            <div className="text-3xl font-bold gradient-text mb-2">98%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
          </div>
          
          <div>
            <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Support</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}