'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  ShoppingCart, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Download,
  Eye,
  Star
} from 'lucide-react'

const stats = [
  {
    title: 'Total Books',
    value: '1,247',
    change: '+12%',
    icon: BookOpen,
    color: 'from-blue-500 to-blue-600'
  },
  {
    title: 'Total Orders',
    value: '3,891',
    change: '+28%',
    icon: ShoppingCart,
    color: 'from-green-500 to-green-600'
  },
  {
    title: 'Active Users',
    value: '15,432',
    change: '+18%',
    icon: Users,
    color: 'from-purple-500 to-purple-600'
  },
  {
    title: 'Revenue (USDT)',
    value: '₮45,678',
    change: '+35%',
    icon: DollarSign,
    color: 'from-orange-500 to-orange-600'
  }
]

const recentOrders = [
  {
    id: 'ORD-001',
    customer: 'Sarah Mitchell',
    book: 'Advanced Business Strategy',
    amount: '₮24.99',
    status: 'completed',
    date: '2024-03-15'
  },
  {
    id: 'ORD-002',
    customer: 'Marcus Chen',
    book: 'Nursing Fundamentals',
    amount: '₮19.99',
    status: 'completed',
    date: '2024-03-15'
  },
  {
    id: 'ORD-003',
    customer: 'Emily Rodriguez',
    book: 'Data Science with Python',
    amount: '₮29.99',
    status: 'processing',
    date: '2024-03-14'
  },
  {
    id: 'ORD-004',
    customer: 'David Thompson',
    book: 'Psychology & Human Behavior',
    amount: '₮22.99',
    status: 'completed',
    date: '2024-03-14'
  }
]

const topBooks = [
  {
    id: '1',
    title: 'Advanced Business Strategy',
    author: 'Dr. Sarah Johnson',
    sales: 234,
    revenue: '₮5,847.66',
    rating: 4.8
  },
  {
    id: '2',
    title: 'Nursing Fundamentals',
    author: 'Prof. Maria Rodriguez',
    sales: 189,
    revenue: '₮3,787.11',
    rating: 4.9
  },
  {
    id: '3',
    title: 'Data Science with Python',
    author: 'Dr. Michael Chen',
    sales: 156,
    revenue: '₮4,678.44',
    rating: 4.7
  },
  {
    id: '4',
    title: 'Psychology & Human Behavior',
    author: 'Dr. Emily Watson',
    sales: 203,
    revenue: '₮4,666.97',
    rating: 4.6
  }
]

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-poppins mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor your bookstore performance and manage operations
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <div className="text-sm text-green-600 dark:text-green-400 font-semibold">
                  {stat.change}
                </div>
                <div className="text-xs text-gray-500">vs last month</div>
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {stat.title}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Orders
            </h3>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {order.id}
                  </div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">
                    {order.amount}
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {order.book}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    {order.customer} • {order.date}
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.status === 'completed' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                  }`}>
                    {order.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Books */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Top Selling Books
            </h3>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {topBooks.map((book) => (
              <div key={book.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-16 bg-gradient-to-br from-deep-blue to-teal rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    PDF
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1 line-clamp-1">
                      {book.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {book.author}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-gray-600 dark:text-gray-400">
                          {book.sales} sales
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-gray-600 dark:text-gray-400">
                          {book.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {book.revenue}
                    </div>
                    <div className="text-xs text-gray-500">revenue</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Quick Actions
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
            <BookOpen className="h-8 w-8 text-deep-blue mb-2" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Add New Book
            </span>
          </button>
          
          <button className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
            <Tag className="h-8 w-8 text-teal mb-2" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Create Deal
            </span>
          </button>
          
          <button className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
            <Users className="h-8 w-8 text-purple-500 mb-2" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Manage Users
            </span>
          </button>
          
          <button className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
            <Download className="h-8 w-8 text-green-500 mb-2" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Export Data
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  )
}