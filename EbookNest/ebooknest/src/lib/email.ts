import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_SERVER_HOST,
  port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
  secure: process.env.EMAIL_SERVER_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD
  }
})

interface EmailOptions {
  to: string
  subject: string
  text?: string
  html?: string
  attachments?: Array<{
    filename: string
    content: Buffer | string
    contentType?: string
  }>
}

export class EmailService {
  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
        attachments: options.attachments
      })
    } catch (error) {
      console.error('Error sending email:', error)
      throw new Error('Failed to send email')
    }
  }

  async sendBookDeliveryEmail(
    to: string,
    customerName: string,
    bookTitle: string,
    bookFile: Buffer,
    fileName: string
  ): Promise<void> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Your EbookNest Purchase</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #004AAD, #2ED1C2); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #ffffff; padding: 30px; border-radius: 0 0 10px 10px; }
          .book-info { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #666; font-size: 14px; }
          .btn { display: inline-block; padding: 12px 24px; background: #004AAD; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📚 Your EbookNest Purchase</h1>
            <p>Thank you for your purchase!</p>
          </div>
          
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Your digital book is ready for download! We're excited to help you on your learning journey.</p>
            
            <div class="book-info">
              <h3>Your Purchase:</h3>
              <p><strong>Book Title:</strong> ${bookTitle}</p>
              <p><strong>Format:</strong> PDF</p>
              <p><strong>Purchase Date:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
            
            <p>Your book is attached to this email. You can also access it anytime from your EbookNest account.</p>
            
            <p><strong>Important Notes:</strong></p>
            <ul>
              <li>This is a digital product - no physical item will be shipped</li>
              <li>Your purchase includes lifetime access to this book</li>
              <li>You can download the book on multiple devices</li>
              <li>For support, contact us at support@ebooknest.com</li>
            </ul>
            
            <div class="footer">
              <p>Happy learning!</p>
              <p><strong>The EbookNest Team</strong></p>
              <p>www.ebooknest.com</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `

    await this.sendEmail({
      to,
      subject: `Your EbookNest Purchase: ${bookTitle}`,
      html,
      attachments: [
        {
          filename: fileName,
          content: bookFile,
          contentType: 'application/pdf'
        }
      ]
    })
  }

  async sendOrderConfirmationEmail(
    to: string,
    customerName: string,
    orderDetails: {
      orderId: string
      bookTitle: string
      price: number
      currency: string
      orderDate: string
    }
  ): Promise<void> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Order Confirmation - EbookNest</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #004AAD, #2ED1C2); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #ffffff; padding: 30px; border-radius: 0 0 10px 10px; }
          .order-details { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Order Confirmed</h1>
            <p>We're processing your purchase</p>
          </div>
          
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Thank you for your order! We've received your payment and are now processing your digital book.</p>
            
            <div class="order-details">
              <h3>Order Details:</h3>
              <p><strong>Order ID:</strong> ${orderDetails.orderId}</p>
              <p><strong>Book:</strong> ${orderDetails.bookTitle}</p>
              <p><strong>Amount:</strong> ${orderDetails.currency} ${orderDetails.price}</p>
              <p><strong>Order Date:</strong> ${orderDetails.orderDate}</p>
            </div>
            
            <p>You'll receive another email with your book download link within the next few minutes.</p>
            
            <div class="footer">
              <p>Thank you for choosing EbookNest!</p>
              <p><strong>The EbookNest Team</strong></p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `

    await this.sendEmail({
      to,
      subject: `Order Confirmation - ${orderDetails.orderId}`,
      html
    })
  }

  async sendNewsletterWelcomeEmail(to: string, customerName: string): Promise<void> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Welcome to EbookNest Newsletter</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #004AAD, #2ED1C2); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #ffffff; padding: 30px; border-radius: 0 0 10px 10px; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📧 Welcome to EbookNest!</h1>
            <p>You're now part of our community</p>
          </div>
          
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Welcome to the EbookNest newsletter! You've successfully subscribed to receive:</p>
            
            <ul>
              <li>Exclusive textbook deals and discounts</li>
              <li>Study tips and academic resources</li>
              <li>Early access to new book releases</li>
              <li>Student success stories and guides</li>
            </ul>
            
            <p>Your first exclusive discount code is on its way! Keep an eye on your inbox.</p>
            
            <div class="footer">
              <p>Happy learning!</p>
              <p><strong>The EbookNest Team</strong></p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `

    await this.sendEmail({
      to,
      subject: 'Welcome to EbookNest Newsletter!',
      html
    })
  }
}

export const emailService = new EmailService()