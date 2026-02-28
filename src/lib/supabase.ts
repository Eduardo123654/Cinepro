import { createBrowserClient } from '@supabase/ssr'

// Vercel na nuvem ignora o arquivo .env.local por padrão na build.
// Como essas chaves são PÚBLICAS (visíveis no front de qualquer forma),
// o jeito mais fácil de não quebrar a Vercel é colocar um fallback explícito.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dtalqthfjgftujyennls.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0YWxxdGhmamdmdHVqeWVubmxzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNzcyNTMsImV4cCI6MjA4NzY1MzI1M30.3foGXTCgdSuy78taNuyUdaJQ5R3jMSWzYswMejI6Tqc";

export function createClient() {
    return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
