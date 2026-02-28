import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dtalqthfjgftujyennls.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0YWxxdGhmamdmdHVqeWVubmxzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNzcyNTMsImV4cCI6MjA4NzY1MzI1M30.3foGXTCgdSuy78taNuyUdaJQ5R3jMSWzYswMejI6Tqc'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testFetch() {
    const { data: dbProposals, error: dbError } = await supabase.from('proposals').select('*');
    if (dbError) {
        console.error("Error fetching all:", dbError)
    } else {
        console.log("All proposals count:", dbProposals.length)
        const target = dbProposals.find(p => p.id === '7b07295f-5b94-4adf-8fc5-cae23a7791bb')
        if (target) {
            console.log("Found target in select('*')!")
        } else {
            console.log("Target not found in select('*') output!")
        }
    }

    const { data: single, error: singleError } = await supabase.from('proposals').select('*').eq('id', '7b07295f-5b94-4adf-8fc5-cae23a7791bb').single();
    if (singleError) {
        console.error("Error fetching single:", singleError)
    } else {
        console.log("Single fetch successful! Name:", single.name)
        // Let's write the response to a json file to inspect it
        import('fs').then(fs => fs.writeFileSync('recovered_proposal.json', JSON.stringify(single, null, 2)));
    }
}

testFetch()
