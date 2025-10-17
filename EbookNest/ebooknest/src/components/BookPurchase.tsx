'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Download, Clock, Check } from 'lucide-react'
import toast from 'react-hot-toast'

interface BookPurchaseProps {
  bookId: string
  bookTitle: string
  price: number
  onPurchaseComplete?: () => void
}

export default function BookPurchase({ 
  bookId, 
  bookTitle, 
  price, 
  onPurchaseComplete 
}: BookPurchaseProps) {
  const [isPurchasing, setIsPurchasing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'completed' | 'failed'>('idle')
  const [paymentInfo, setPaymentInfo] = useState<any>(null)

  const handlePurchase = async () => {
    setIsPurchasing(true)
    setPaymentStatus('processing')

    try {
      // Create order in your database first
      const orderResponse = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          bookId,
          bookTitle,
          price
        })
      })

      if (!orderResponse.ok) {
        throw new Error('Failed to create order')
      }

      const { orderId } = await orderResponse.json()

      // Create payment with NOWPayments
      const paymentResponse = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          bookId,
          price,
          orderId,
          description: `Purchase of ${bookTitle}`
        })
      })

      if (!paymentResponse.ok) {
        throw new Error('Failed to create payment')
      }

      const { payment } = await paymentResponse.json()
      setPaymentInfo(payment)

      // Show payment instructions
      toast.success('Payment created! Please send USDT to the provided address.', {
        duration: 10000
      })

      // Start polling for payment status
      pollPaymentStatus(payment.id)

    } catch (error) {
      console.error('Error creating purchase:', error)
      toast.error('Failed to create purchase. Please try again.')
      setPaymentStatus('failed')
      setIsPurchasing(false)
    }
  }

  const pollPaymentStatus = async (paymentId: string) => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/payments?paymentId=${paymentId}`)
        const { payment } = await response.json()

        if (payment.status === 'finished') {
          clearInterval(interval)
          setPaymentStatus('completed')
          setIsPurchasing(false)
          toast.success('Payment completed! Your book will be sent to your email shortly.')
          
          if (onPurchaseComplete) {
            onPurchaseComplete()
          }
        } else if (payment.status === 'failed' || payment.status === 'expired') {
          clearInterval(interval)
          setPaymentStatus('failed')
          setIsPurchasing(false)
          toast.error('Payment failed or expired. Please try again.')
        }
      } catch (error) {
        console.error('Error polling payment status:', error)
      }
    }, 5000) // Poll every 5 seconds

    // Stop polling after 30 minutes
    setTimeout(() => {
      clearInterval(interval)
      if (paymentStatus === 'processing') {
        setPaymentStatus('failed')
        setIsPurchasing(false)
        toast.error('Payment session expired. Please try again.')
      }
    }, 30 * 60 * 1000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  if (paymentStatus === 'processing' && paymentInfo) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Payment in Progress</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Please send exactly {paymentInfo.amount} USDT to the address below
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Payment Address:</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={paymentInfo.address}
                readOnly
                className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm"
              />
              <button
                onClick={() => copyToClipboard(paymentInfo.address)}
                className="px-3 py-2 bg-deep-blue text-white rounded-lg text-sm hover:bg-blue-700"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold">!</span>
              </div>
              <div className="text-sm text-yellow-800 dark:text-yellow-200">
                <p><strong>Important:</strong> Send exactly {paymentInfo.amount} USDT to avoid payment issues.</p>
                <p>Payment expires in 30 minutes.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  if (paymentStatus === 'completed') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Purchase Successful!</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Your book will be sent to your email shortly.
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
            <Download className="h-4 w-4" />
            <span>Check your inbox for the download link</span>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-1">{bookTitle}</h3>
          <p className="text-2xl font-bold gradient-text">${price} USDT</p>
        </div>
        
        <button
          onClick={handlePurchase}
          disabled={isPurchasing}
          className="btn-primary inline-flex items-center space-x-2"
        >
          {isPurchasing ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <ShoppingCart className="h-5 w-5" />
              <span>Buy Now</span>
            </>
          )}
        </button>
      </div>

      {paymentStatus === 'failed' && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-800 dark:text-red-200">
            Payment failed. Please try again or contact support.
          </p>
        </div>
      )}
    </div>
  )
}