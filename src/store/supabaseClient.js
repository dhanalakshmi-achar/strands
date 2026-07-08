import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';
export const supabase = createClient(supabaseUrl, supabaseAnonKey, GROQ_API_KEY)
