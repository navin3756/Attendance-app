import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('⚠️  Supabase credentials not found in environment variables');
}

// Public client (for client-side operations)
export const supabase = createClient(
    supabaseUrl || '',
    supabaseAnonKey || ''
);

// Admin client (for server-side operations with elevated privileges)
export const supabaseAdmin = createClient(
    supabaseUrl || '',
    supabaseServiceKey || supabaseAnonKey || '',
    {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    }
);

export default supabase;
