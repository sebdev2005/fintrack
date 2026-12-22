// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url) {
  throw new Error('Falta la variable de entorno: VITE_SUPABASE_URL');
}

if (!key) {
  throw new Error('Falta la variable de entorno: VITE_SUPABASE_PUBLISHABLE_KEY');
}

export const supabase = createClient(url, key, {
  auth: {
    persistSession: true,      
    autoRefreshToken: true,    
    detectSessionInUrl: true, 
  },
});
