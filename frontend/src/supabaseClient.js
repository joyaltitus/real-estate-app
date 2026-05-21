import { createClient } from '@supabase/supabase-js'

// Creates and exports a Supabase client using env vars
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
)

export default supabase
