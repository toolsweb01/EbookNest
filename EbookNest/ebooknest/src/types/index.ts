export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  category: string;
  coverImage: string;
  description: string;
  isbn?: string;
  pages?: number;
  format: 'PDF' | 'EPUB' | 'MOBI';
  tags: string[];
  rating: number;
  reviewCount: number;
  publishedDate: string;
  fileUrl?: string;
  isFeatured?: boolean;
  isDeal?: boolean;
  dealExpiry?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  bookCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  review: string;
  course: string;
  date: string;
}

export interface Order {
  id: string;
  userId: string;
  bookId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  paymentId: string;
  createdAt: string;
  book: Book;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isAdmin?: boolean;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  discount: number;
  expiryDate: string;
  books: Book[];
}