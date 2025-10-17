import { NextRequest, NextResponse } from 'next/server'
import { paymentsService } from '@/lib/payments'

export async function POST(request: NextRequest) {
  try {
    const { bookId, price, orderId, description } = await request.json()

    if (!bookId || !price || !orderId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const paymentRequest = {
      price_amount: price,
      price_currency: 'usd' as const,
      pay_currency: 'usdt' as const,
      ipn_callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/payments`,
      order_id: orderId,
      order_description: description || `EbookNest Purchase - Book ID: ${bookId}`,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`
    }

    const payment = await paymentsService.createPayment(paymentRequest)

    return NextResponse.json({
      success: true,
      payment: {
        id: payment.payment_id,
        status: payment.payment_status,
        address: payment.pay_address,
        amount: payment.pay_amount,
        currency: payment.pay_currency,
        orderId: payment.order_id,
        createdAt: payment.created_at,
        expireAt: payment.expire_at
      }
    })
  } catch (error) {
    console.error('Error creating payment:', error)
    return NextResponse.json(
      { error: 'Failed to create payment' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const paymentId = searchParams.get('paymentId')

    if (!paymentId) {
      return NextResponse.json(
        { error: 'Payment ID is required' },
        { status: 400 }
      )
    }

    const payment = await paymentsService.getPaymentStatus(paymentId)

    return NextResponse.json({
      success: true,
      payment: {
        id: payment.payment_id,
        status: payment.payment_status,
        orderId: payment.order_id,
        amount: payment.price_amount,
        currency: payment.price_currency
      }
    })
  } catch (error) {
    console.error('Error getting payment status:', error)
    return NextResponse.json(
      { error: 'Failed to get payment status' },
      { status: 500 }
    )
  }
}