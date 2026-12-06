import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.0/+esm';

const SUPABASE_URL = 'https://oevbdcfpmzueagmdaaub.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable__FEfyBsEH3g309m1CNHMeQ_fY0DIbGV';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
