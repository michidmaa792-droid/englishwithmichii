import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://supabase.com/dashboard/project/rserzzpwtmswwjivefzj";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_YlTo878LVI2m1hsvCvQJVA_UQW7kmBt";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
