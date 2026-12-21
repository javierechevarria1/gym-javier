import {createClient} from '@supabase/supabase-js';
const env=import.meta.env;
export const cloudConfigured=Boolean(env.VITE_SUPABASE_URL?.startsWith('https://')&&env.VITE_SUPABASE_ANON_KEY);
export const supabase=cloudConfigured?createClient(env.VITE_SUPABASE_URL,env.VITE_SUPABASE_ANON_KEY):null;
