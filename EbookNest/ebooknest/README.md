# EbookNest - Digital Textbook Platform

A modern, fast, and secure digital bookstore platform designed specifically for students. Built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

### For Students
- **Affordable Prices**: Save up to 80% on textbooks
- **Instant Delivery**: Get books in seconds after purchase
- **USDT Payments**: Secure cryptocurrency payments
- **Verified Content**: Quality-checked textbooks and study materials
- **Mobile Responsive**: Works perfectly on all devices

### For Admins
- **Web Dashboard**: Full-featured admin panel
- **Mobile App**: React Native admin app for on-the-go management
- **Real-time Analytics**: Track sales, users, and performance
- **Order Management**: Complete order lifecycle management
- **Book Management**: Add, edit, and organize books

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Backend
- **Database**: Supabase (PostgreSQL)
- **Authentication**: NextAuth.js + Supabase Auth
- **Payments**: NOWPayments API (USDT)
- **Email**: Nodemailer
- **File Storage**: Cloudinary

### Mobile Admin App
- **Framework**: React Native + Expo
- **Navigation**: React Navigation
- **UI Components**: React Native Paper
- **Charts**: React Native Chart Kit

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- NOWPayments account
- Cloudinary account

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ebooknest.git
   cd ebooknest
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Copy `.env.local.example` to `.env.local` and fill in your values:
   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

   # NOWPayments
   NOWPAYMENTS_API_KEY=your-api-key
   NOWPAYMENTS_IPN_SECRET=your-ipn-secret

   # Email
   EMAIL_SERVER_API=your-email-api
   EMAIL_FROM=noreply@ebooknest.com

   # NextAuth
   NEXTAUTH_SECRET=your-nextauth-secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Database Setup**
   - Create a new Supabase project
   - Run the SQL scripts in `/database/schema.sql`
   - Add sample data from `/database/sample-data.sql`

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## 📱 Mobile App Setup

1. **Navigate to mobile app directory**
   ```bash
   cd ebooknest-mobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   Create `.env` file with your Supabase credentials

4. **Run the app**
   ```bash
   npm start
   ```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy!

### Other Platforms
- **Netlify**: Support for Next.js with proper configuration
- **AWS Amplify**: Full AWS integration
- **Digital Ocean**: App Platform support

## 📊 Database Schema

### Books Table
```sql
CREATE TABLE books (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  category VARCHAR(100) NOT NULL,
  cover_image TEXT,
  description TEXT,
  format VARCHAR(10) NOT NULL,
  tags TEXT[],
  rating DECIMAL(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  file_url TEXT,
  is_featured BOOLEAN DEFAULT FALSE,
  is_deal BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  book_id UUID REFERENCES books(id),
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  payment_id VARCHAR(255) UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 💳 Payment Flow

1. **Customer selects book** and clicks "Buy Now"
2. **Order created** in database with pending status
3. **Payment request** sent to NOWPayments API
4. **USDT address** generated for customer
5. **Customer sends** exact USDT amount
6. **Webhook received** when payment confirmed
7. **Book delivered** via email
8. **Order status** updated to completed

## 📧 Email Templates

The platform includes email templates for:
- Order confirmation
- Book delivery with attachment
- Newsletter welcome
- Payment failed notifications

## 🔐 Security Features

- JWT-based authentication
- Encrypted payment webhooks
- Secure file storage
- Input validation and sanitization
- Rate limiting on API routes
- HTTPS enforcement

## 📈 Performance Optimizations

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based splitting
- **Caching**: ISR/SSR for optimal performance
- **Database**: Indexed queries for fast data retrieval
- **CDN**: Global content delivery

## 🎨 Customization

### Colors
- Primary: `#004AAD` (Deep Blue)
- Secondary: `#2ED1C2` (Teal)
- Background: `#FFFFFF` / `#1a1a1a`
- Text: `#333333` / `#ffffff`

### Fonts
- **Display**: Poppins (headings)
- **Body**: Inter (content)

## 📱 Mobile Features

- **Push Notifications**: New order alerts
- **Offline Mode**: View cached data
- **Biometric Auth**: Fingerprint/Face ID
- **Real-time Sync**: Live data updates
- **Responsive Design**: All screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- **Documentation**: Check the `/docs` folder
- **Issues**: GitHub Issues
- **Email**: support@ebooknest.com
- **Discord**: Join our community server

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Supabase** for the backend infrastructure
- **NOWPayments** for crypto payment processing
- **React Native Community** for mobile components
- **All Contributors** who helped build this platform

---

**Built with ❤️ for students worldwide**