/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost', 'res.cloudinary.com'],
  },
  env: {
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
    NOWPAYMENTS_API_KEY: process.env.NOWPAYMENTS_API_KEY,
    EMAIL_SERVER_API: process.env.EMAIL_SERVER_API,
  },
}

module.exports = nextConfig