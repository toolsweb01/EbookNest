export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      books: {
        Row: {
          id: string
          title: string
          author: string
          price: number
          original_price: number | null
          category: string
          cover_image: string
          description: string
          isbn: string | null
          pages: number | null
          format: string
          tags: string[]
          rating: number
          review_count: number
          published_date: string
          file_url: string | null
          is_featured: boolean | null
          is_deal: boolean | null
          deal_expiry: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          author: string
          price: number
          original_price?: number | null
          category: string
          cover_image: string
          description: string
          isbn?: string | null
          pages?: number | null
          format: string
          tags?: string[]
          rating?: number
          review_count?: number
          published_date?: string
          file_url?: string | null
          is_featured?: boolean | null
          is_deal?: boolean | null
          deal_expiry?: string | null
        }
        Update: {
          id?: string
          title?: string
          author?: string
          price?: number
          original_price?: number | null
          category?: string
          cover_image?: string
          description?: string
          isbn?: string | null
          pages?: number | null
          format?: string
          tags?: string[]
          rating?: number
          review_count?: number
          published_date?: string
          file_url?: string | null
          is_featured?: boolean | null
          is_deal?: boolean | null
          deal_expiry?: string | null
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          icon: string
          book_count: number
        }
        Insert: {
          id?: string
          name: string
          slug: string
          icon: string
          book_count?: number
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          icon?: string
          book_count?: number
        }
      }
      testimonials: {
        Row: {
          id: string
          name: string
          avatar: string
          rating: number
          review: string
          course: string
          date: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          avatar: string
          rating: number
          review: string
          course: string
          date: string
        }
        Update: {
          id?: string
          name?: string
          avatar?: string
          rating?: number
          review?: string
          course?: string
          date?: string
        }
      }
      orders: {
        Row: {
          id: string
          user_id: string
          book_id: string
          amount: number
          currency: string
          status: string
          payment_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          book_id: string
          amount: number
          currency: string
          status?: string
          payment_id: string
        }
        Update: {
          id?: string
          user_id?: string
          book_id?: string
          amount?: number
          currency?: string
          status?: string
          payment_id?: string
        }
      }
      deals: {
        Row: {
          id: string
          title: string
          description: string
          discount: number
          expiry_date: string
          is_active: boolean
          book_ids: string[]
        }
        Insert: {
          id?: string
          title: string
          description: string
          discount: number
          expiry_date: string
          is_active?: boolean
          book_ids?: string[]
        }
        Update: {
          id?: string
          title?: string
          description?: string
          discount?: number
          expiry_date?: string
          is_active?: boolean
          book_ids?: string[]
        }
      }
    }
  }
}