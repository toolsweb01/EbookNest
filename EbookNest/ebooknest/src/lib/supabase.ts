import { createClient } from '@supabase/supabase-js'
import { Database } from './database.types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const getBooks = async () => {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export const getBookById = async (id: string) => {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data
}

export const getFeaturedBooks = async () => {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .eq('is_featured', true)
    .limit(8)
  
  if (error) throw error
  return data
}

export const getDeals = async () => {
  const { data, error } = await supabase
    .from('deals')
    .select('*, books(*)')
    .eq('is_active', true)
  
  if (error) throw error
  return data
}

export const getTestimonials = async () => {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(6)
  
  if (error) throw error
  return data
}