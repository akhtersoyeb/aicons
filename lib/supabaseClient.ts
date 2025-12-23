import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";

if (
  !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  !process.env.NEXT_PUBLIC_SUPABASE_URL
) {
  console.warn(
    "Missing Supabase environment variables. Authentication will not work.",
  );
}

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
);
