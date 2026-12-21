import {createClient} from '@supabase/supabase-js';

// Public frontend configuration for Javier Training's hosted deployment.
// This publishable key is not a database password or a privileged key.
// The database is protected by authentication and row-level security.
const env = import.meta.env;
const explicitConfig = Boolean(env.VITE_SUPABASE_URL || env.VITE_SUPABASE_ANON_KEY);
const url = explicitConfig ? (env.VITE_SUPABASE_URL || '') : (env.PROD ? 'https://xrkmtmjwxsdhzmcvespd.supabase.co' : '');
const publishableKey = explicitConfig ? (env.VITE_SUPABASE_ANON_KEY || '') : (env.PROD ? 'sb_publishable_AXHTF3i6MnkSVY4GrOqSQA_VN7iMUYm' : '');
export const cloudConfigured = Boolean(url.startsWith('https://') && publishableKey);
export const supabase = cloudConfigured ? createClient(url, publishableKey) : null;
