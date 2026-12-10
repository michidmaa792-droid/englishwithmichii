import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://rserzzpwtmswwjivefzj.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "ЭНД_PUBLIC_KEY-ЭЭ_ХИЙНЭ";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
