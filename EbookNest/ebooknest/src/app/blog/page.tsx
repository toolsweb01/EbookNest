'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, User, Tag, ArrowRight } from 'lucide-react'

const blogPosts = [
  {
    id: '1',
    title: 'How to Save Money on College Textbooks: The Ultimate Guide',
    excerpt: 'Discover proven strategies to save hundreds of dollars on textbooks every semester without compromising on quality.',
    image: '/api/placeholder/800/400',
    author: 'Sarah Johnson',
    date: '2024-03-15',
    readTime: '8 min read',
    category: 'Student Life',
    tags: ['savings', 'textbooks', 'college', 'tips']
  },
  {
    id: '2',
    title: 'The Future of Digital Learning: Why eBooks Are the Future',
    excerpt: 'Explore how digital textbooks are revolutionizing education and why students are making the switch.',
    image: '/api/placeholder/800/400',
    author: 'Dr. Michael Chen',
    date: '2024-03-10',
    readTime: '6 min read',
    category: 'Technology',
    tags: ['digital learning', 'ebooks', 'technology', 'education']
  },
  {
    id: '3',
    title: 'Top 10 Study Techniques for Nursing Students',
    excerpt: 'Master your nursing exams with these proven study methods used by successful nursing students.',
    image: '/api/placeholder/800/400',
    author: 'Prof. Maria Rodriguez',
    date: '2024-03-08',
    readTime: '10 min read',
    category: 'Study Tips',
    tags: ['nursing', 'study tips', 'exams', 'healthcare']
  },
  {
    id: '4',
    title: 'Cryptocurrency in Education: The Rise of USDT Payments',
    excerpt: 'Understanding how USDT and crypto payments are making education more accessible globally.',
    image: '/api/placeholder/800/400',
    author: 'Alex Thompson',
    date: '2024-03-05',
    readTime: '7 min read',
    category: 'Finance',
    tags: ['cryptocurrency', 'USDT', 'payments', 'global access']
  },
  {
    id: '5',
    title: 'MBA Essentials: Must-Have Books for Business Students',
    excerpt: 'A curated list of essential textbooks every MBA student should have in their digital library.',
    image: '/api/placeholder/800/400',
    author: 'Dr. Emily Watson',
    date: '2024-03-03',
    readTime: '9 min read',
    category: 'Business',
    tags: ['MBA', 'business', 'textbooks', 'recommended']
  },
  {
    id: '6',
    title: 'The Psychology of Learning: How to Study Smarter, Not Harder',
    excerpt: 'Apply psychological principles to improve your learning efficiency and academic performance.',
    image: '/api/placeholder/800/400',
    author: 'Prof. David Park',
    date: '2024-03-01',
    readTime: '12 min read',
    category: 'Psychology',
    tags: ['psychology', 'learning', 'study methods', 'academic success']
  }
]

const categories = ['All', 'Student Life', 'Technology', 'Study Tips', 'Finance', 'Business', 'Psychology']

export default function BlogPage() {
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
            Student <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Tips, guides, and insights to help you succeed in your academic journey and save money on textbooks.
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-teal text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>
              
              <div className="p-8 lg:p-12">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-sm text-teal font-semibold">
                    {blogPosts[0].category}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(blogPosts[0].date).toLocaleDateString()}
                  </span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-bold font-poppins mb-4">
                  {blogPosts[0].title}
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                  {blogPosts[0].excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-deep-blue to-teal rounded-full flex items-center justify-center text-white font-semibold">
                      {blogPosts[0].author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{blogPosts[0].author}</div>
                      <div className="text-xs text-gray-500">{blogPosts[0].readTime}</div>
                    </div>
                  </div>
                  
                  <Link
                    href={`/blog/${blogPosts[0].id}`}
                    className="btn-primary inline-flex items-center space-x-2"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === 'All'
                  ? 'bg-deep-blue text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-deep-blue hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {blogPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden card-hover"
            >
              <div className="relative h-48">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 dark:bg-gray-800/90 text-deep-blue dark:text-teal px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold font-poppins mb-3 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-deep-blue to-teal rounded-full flex items-center justify-center text-white text-xs font-semibold">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {post.author}
                    </span>
                  </div>
                  
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-teal hover:text-teal-600 text-sm font-medium inline-flex items-center space-x-1"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-deep-blue to-teal rounded-2xl p-8 text-center text-white"
        >
          <h3 className="text-2xl font-bold font-poppins mb-4">
            Never Miss a Study Tip
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest study guides, money-saving tips, and exclusive deals delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-deep-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}