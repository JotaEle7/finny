
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase env variables missing. Check .env.local')
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
)
