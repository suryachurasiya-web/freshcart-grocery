// 1) Create a Supabase project.
// 2) Put your Project URL and anon/publishable key below.
// NEVER put a Supabase service_role/secret key here.
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY";

const supabaseReady =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR_") &&
  !SUPABASE_ANON_KEY.includes("YOUR_");

const sb = supabaseReady
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// Store WhatsApp number, digits only, country code included.
// Example format for India: 919876543210
const STORE_WHATSAPP = "91XXXXXXXXXX";