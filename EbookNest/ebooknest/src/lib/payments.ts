import axios from 'axios'

const NOWPAYMENTS_API_URL = 'https://api.nowpayments.io/v1'
const NOWPAYMENTS_API_KEY = process.env.NOWPAYMENTS_API_KEY

interface PaymentRequest {
  price_amount: number
  price_currency: 'usd'
  pay_currency: 'usdt'
  ipn_callback_url: string
  order_id: string
  order_description: string
  success_url?: string
  cancel_url?: string
}

interface PaymentResponse {
  payment_id: string
  payment_status: string
  pay_address: string
  price_amount: number
  price_currency: string
  pay_amount: number
  pay_currency: string
  order_id: string
  order_description: string
  ipn_callback_url: string
  success_url: string
  cancel_url: string
  created_at: string
  updated_at: string
  expire_at: string
}

export class NOWPaymentsService {
  private api: any

  constructor() {
    this.api = axios.create({
      baseURL: NOWPAYMENTS_API_URL,
      headers: {
        'x-api-key': NOWPAYMENTS_API_KEY,
        'Content-Type': 'application/json'
      }
    })
  }

  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const response = await this.api.post('/payment', request)
      return response.data
    } catch (error) {
      console.error('Error creating payment:', error)
      throw new Error('Failed to create payment')
    }
  }

  async getPaymentStatus(paymentId: string): Promise<PaymentResponse> {
    try {
      const response = await this.api.get(`/payment/${paymentId}`)
      return response.data
    } catch (error) {
      console.error('Error getting payment status:', error)
      throw new Error('Failed to get payment status')
    }
  }

  async getPaymentList(limit: number = 100): Promise<any> {
    try {
      const response = await this.api.get(`/payment?limit=${limit}`)
      return response.data
    } catch (error) {
      console.error('Error getting payment list:', error)
      throw new Error('Failed to get payment list')
    }
  }

  async getEstimatedPrice(amount: number, currency_from: string = 'usd', currency_to: string = 'usdt'): Promise<any> {
    try {
      const response = await this.api.get(`/estimate?amount=${amount}&currency_from=${currency_from}&currency_to=${currency_to}`)
      return response.data
    } catch (error) {
      console.error('Error getting estimated price:', error)
      throw new Error('Failed to get estimated price')
    }
  }

  async createInvoice(request: any): Promise<any> {
    try {
      const response = await this.api.post('/invoice', request)
      return response.data
    } catch (error) {
      console.error('Error creating invoice:', error)
      throw new Error('Failed to create invoice')
    }
  }
}

export const paymentsService = new NOWPaymentsService()

// Webhook handler for payment notifications
export async function handlePaymentWebhook(body: any): Promise<void> {
  const { payment_id, payment_status, order_id } = body

  if (payment_status === 'finished') {
    // Payment completed successfully
    console.log(`Payment ${payment_id} for order ${order_id} completed`)
    
    // Here you would:
    // 1. Update the order status in your database
    // 2. Send the purchased book to the customer via email
    // 3. Update inventory if needed
    // 4. Send confirmation email
    
    // Example:
    // await updateOrderStatus(order_id, 'completed')
    // await sendBookToCustomer(order_id)
    // await sendConfirmationEmail(order_id)
  } else if (payment_status === 'failed') {
    // Payment failed
    console.log(`Payment ${payment_id} for order ${order_id} failed`)
    
    // Here you would:
    // 1. Update the order status to failed
    // 2. Notify the customer about the failed payment
    
    // Example:
    // await updateOrderStatus(order_id, 'failed')
    // await sendPaymentFailedEmail(order_id)
  }
}