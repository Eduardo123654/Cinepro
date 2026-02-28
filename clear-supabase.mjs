import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabase = createClient(supabaseUrl, supabaseKey)

async function clear() {
    const { error } = await supabase.from('proposals').delete().eq('name', 'Test Proposal')
    if (error) console.error("Error clearing:", error)
    else console.log("Cleared table successfully.")
}

clear()
