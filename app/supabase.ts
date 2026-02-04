import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://nlotztompilcdkyfjmla.supabase.co";
const SUPABASE_KEY = "sb_publishable_ju61_QrCEWr3EaRxZ-y3RQ_LVWRUbCY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
