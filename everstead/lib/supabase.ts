import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vrvoxkpxneiohgneqait.supabase.co";
const supabaseKey = "sb_publishable_fC7DqBtyJOSi0MQqBNy4SA_9Pe5JbEd";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
