import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dtalqthfjgftujyennls.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0YWxxdGhmamdmdHVqeWVubmxzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNzcyNTMsImV4cCI6MjA4NzY1MzI1M30.3foGXTCgdSuy78taNuyUdaJQ5R3jMSWzYswMejI6Tqc'

export function createClient() {
  return createBrowserClient(
    supabaseUrl,
    supabaseKey
  )
}
