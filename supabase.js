import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://edsraycbpggyxnylgggg.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_y5UW5Y5r2Lfx4VM1hioyLw_U_MKIcE2";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);