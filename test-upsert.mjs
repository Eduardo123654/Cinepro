import { createClient } from '@supabase/supabase-js'
import crypto from 'crypto'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabase = createClient(supabaseUrl, supabaseKey)

async function test() {
  const newId = crypto.randomUUID()
  const payload = [{
      id: newId,
      name: 'Test Upsert',
      config: {},
      deliverables: []
  }]
  
  console.log("Upserting payload:", payload)
  const { data, error } = await supabase.from('proposals').upsert(payload, { onConflict: 'id' }).select()
  
  if (error) {
    console.error("Supabase Error:", error)
  } else {
    console.log("Success:", data)
  }
}

test()
