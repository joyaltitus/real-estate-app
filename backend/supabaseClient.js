import { createClient } from '@supabase/supabase-js';

// Creates and exports a Supabase client using credentials from environment variables
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

export default supabase;
