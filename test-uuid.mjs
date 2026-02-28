import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

async function test() {
    const { data, error } = await supabase.from('proposals').insert([
        { id: '1725612349', name: 'Test Proposal', config: {}, deliverables: [] }
    ])

    if (error) {
        console.error("Error inserting:", error)
    } else {
        console.log("Success:", data)
    }
}

test()
