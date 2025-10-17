import { NextRequest, NextResponse } from 'next/server'
import { handlePaymentWebhook } from '@/lib/payments'
import { emailService } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Verify webhook signature if you have IPN secret configured
    const signature = request.headers.get('x-nowpayments-sig')
    if (process.env.NOWPAYMENTS_IPN_SECRET && signature) {
      // Add signature verification logic here if needed
      // This is optional but recommended for security
    }

    // Handle the webhook notification
    await handlePaymentWebhook(body)

    // If payment is completed, send book to customer
    if (body.payment_status === 'finished') {
      // Extract order details from the webhook
      const { order_id, payment_id } = body
      
      // Here you would typically:
      // 1. Get order details from your database
      // 2. Get the customer's email
      // 3. Get the book file from your storage
      // 4. Send the book via email
      
      // Example implementation:
      /*
      const order = await getOrderById(order_id)
      const book = await getBookById(order.bookId)
      const bookFile = await getBookFile(book.fileUrl)
      
      await emailService.sendBookDeliveryEmail(
        order.customerEmail,
        order.customerName,
        book.title,
        bookFile,
        `${book.title}.pdf`
      )
      */
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Webhook processed successfully' 
    })
  } catch (error) {
    console.error('Error processing webhook:', error)
    return NextResponse.json(
      { error: 'Failed to process webhook' },
      { status: 500 }
    )
  }
}