import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUPABASE_URL = 'https://ainqervaolyzeczrcffl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_uHo4GjJrE0eidK0ML-r7nw_Y6EzBi5h';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
