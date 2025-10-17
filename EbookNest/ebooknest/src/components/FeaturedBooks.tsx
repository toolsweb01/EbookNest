'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { BookOpen, Star, ShoppingCart, Eye } from 'lucide-react'
import { Book } from '@/types'

const sampleBooks: Book[] = [
  {
    id: '1',
    title: 'Advanced Business Strategy',
    author: 'Dr. Sarah Johnson',
    price: 24.99,
    originalPrice: 89.99,
    category: 'Business',
    coverImage: '/api/placeholder/300/400',
    description: 'Comprehensive guide to modern business strategy and competitive analysis.',
    format: 'PDF',
    tags: ['MBA', 'Strategy', 'Management'],
    rating: 4.8,
    reviewCount: 234,
    publishedDate: '2024-01-15',
    isFeatured: true
  },
  {
    id: '2',
    title: 'Nursing Fundamentals',
    author: 'Prof. Maria Rodriguez',
    price: 19.99,
    originalPrice: 79.99,
    category: 'Nursing',
    coverImage: '/api/placeholder/300/400',
    description: 'Complete nursing fundamentals textbook with practice questions.',
    format: 'PDF',
    tags: ['Nursing', 'Healthcare', 'NCLEX'],
    rating: 4.9,
    reviewCount: 189,
    publishedDate: '2024-02-10',
    isFeatured: true
  },
  {
    id: '3',
    title: 'Data Science with Python',
    author: 'Dr. Michael Chen',
    price: 29.99,
    originalPrice: 99.99,
    category: 'Technology',
    coverImage: '/api/placeholder/300/400',
    description: 'Learn data science concepts with hands-on Python projects.',
    format: 'PDF',
    tags: ['Python', 'Data Science', 'Machine Learning'],
    rating: 4.7,
    reviewCount: 156,
    publishedDate: '2024-01-20',
    isFeatured: true
  },
  {
    id: '4',
    title: 'Psychology & Human Behavior',
    author: 'Dr. Emily Watson',
    price: 22.99,
    originalPrice: 84.99,
    category: 'Psychology',
    coverImage: '/api/placeholder/300/400',
    description: 'Understanding human psychology and behavioral patterns.',
    format: 'EPUB',
    tags: ['Psychology', 'Behavior', 'Research'],
    rating: 4.6,
    reviewCount: 203,
    publishedDate: '2024-03-05',
    isFeatured: true
  }
]

export default function FeaturedBooks() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">
            Featured <span className="gradient-text">Books</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our most popular textbooks and study guides, trusted by thousands of students worldwide.
          </p>
        </motion.div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sampleBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group card-hover"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                {/* Book Cover */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-teal text-white px-2 py-1 rounded-full text-xs font-semibold">
                      {book.format}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Save {Math.round(((book.originalPrice! - book.price) / book.originalPrice!) * 100)}%
                    </span>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-4">
                      <Link
                        href={`/books/${book.id}`}
                        className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                      >
                        <Eye className="h-6 w-6 text-white" />
                      </Link>
                      <button className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                        <ShoppingCart className="h-6 w-6 text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Book Info */}
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <BookOpen className="h-4 w-4 text-teal" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{book.category}</span>
                  </div>
                  
                  <h3 className="text-lg font-semibold font-poppins mb-1 line-clamp-2">
                    {book.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    by {book.author}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(book.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {book.rating} ({book.reviewCount})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold gradient-text">
                        ${book.price}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        ${book.originalPrice}
                      </span>
                    </div>
                    
                    <Link
                      href={`/books/${book.id}`}
                      className="btn-primary text-sm px-4 py-2"
                    >
                      Buy Now
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/shop"
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <span>View All Books</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}