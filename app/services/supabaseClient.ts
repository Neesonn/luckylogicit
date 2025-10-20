import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables:', {
    url: !!supabaseUrl,
    key: !!supabaseAnonKey,
    environment: process.env.NODE_ENV
  });
  throw new Error('Missing Supabase environment variables');
}

console.log('Supabase client initialized:', {
  url: supabaseUrl,
  hasKey: !!supabaseAnonKey,
  environment: process.env.NODE_ENV
});

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase; 