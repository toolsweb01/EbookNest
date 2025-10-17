'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Search, Filter, BookOpen, Star, ShoppingCart, Eye, Tag } from 'lucide-react'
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
  },
  {
    id: '5',
    title: 'Organic Chemistry',
    author: 'Dr. Robert Kim',
    price: 27.99,
    originalPrice: 94.99,
    category: 'Science',
    coverImage: '/api/placeholder/300/400',
    description: 'Complete organic chemistry textbook for undergraduate students.',
    format: 'PDF',
    tags: ['Chemistry', 'Science', 'Organic'],
    rating: 4.5,
    reviewCount: 167,
    publishedDate: '2024-01-30'
  },
  {
    id: '6',
    title: 'Financial Accounting',
    author: 'Prof. Lisa Anderson',
    price: 23.99,
    originalPrice: 87.99,
    category: 'Business',
    coverImage: '/api/placeholder/300/400',
    description: 'Master financial accounting principles and practices.',
    format: 'PDF',
    tags: ['Accounting', 'Finance', 'Business'],
    rating: 4.7,
    reviewCount: 145,
    publishedDate: '2024-02-15'
  }
]

const categories = ['All', 'Business', 'Nursing', 'Technology', 'Psychology', 'Science']
const formats = ['All', 'PDF', 'EPUB', 'MOBI']
const sortOptions = ['Newest', 'Best Selling', 'Lowest Price', 'Highest Rating']

export default function ShopPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedFormat, setSelectedFormat] = useState('All')
  const [sortBy, setSortBy] = useState('Newest')
  const [showFilters, setShowFilters] = useState(false)

  const filteredAndSortedBooks = useMemo(() => {
    let filtered = sampleBooks.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory
      const matchesFormat = selectedFormat === 'All' || book.format === selectedFormat
      
      return matchesSearch && matchesCategory && matchesFormat
    })

    // Sort books
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'Best Selling':
          return b.reviewCount - a.reviewCount
        case 'Lowest Price':
          return a.price - b.price
        case 'Highest Rating':
          return b.rating - a.rating
        case 'Newest':
        default:
          return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
      }
    })

    return filtered
  }, [searchTerm, selectedCategory, selectedFormat, sortBy])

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
          <h1 className="text-3xl md:text-4xl font-bold font-poppins mb-4">
            Digital <span className="gradient-text">Bookstore</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover thousands of verified textbooks and study materials at unbeatable prices.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, author, or topic..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-deep-blue dark:focus:ring-teal"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>

            {/* Desktop Filters */}
            <div className={`${showFilters ? 'block' : 'hidden'} lg:flex lg:space-x-4 flex-1`}>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full lg:w-auto px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-deep-blue dark:focus:ring-teal"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="w-full lg:w-auto px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-deep-blue dark:focus:ring-teal"
              >
                {formats.map(format => (
                  <option key={format} value={format}>{format}</option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full lg:w-auto px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-deep-blue dark:focus:ring-teal"
            >
              {sortOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {filteredAndSortedBooks.length} of {sampleBooks.length} books
          </p>
        </div>

        {/* Books Grid */}
        {filteredAndSortedBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredAndSortedBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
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
                    {book.originalPrice && (
                      <div className="absolute top-4 right-4">
                        <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                          Save {Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}%
                        </span>
                      </div>
                    )}
                    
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

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {book.tags.slice(0, 2).map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold gradient-text">
                          ${book.price}
                        </span>
                        {book.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ${book.originalPrice}
                          </span>
                        )}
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
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No books found</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search terms or filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}