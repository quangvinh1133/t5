import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://mvwxqasxmktrqcmqlhwq.supabase.co";
const SUPABASE_API_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12d3hxYXN4bWt0cnFjbXFsaHdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzNTI4NTEsImV4cCI6MjA4MDkyODg1MX0.Y1fuVsXTRMdKpFut0e-WiHlMU55iEI7rbANcLUnic14";

export const supabase = createClient(SUPABASE_URL, SUPABASE_API_KEY);