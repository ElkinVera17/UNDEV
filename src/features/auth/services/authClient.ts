import { createClient } from "@supabase/supabase-js"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const authClient =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

export function requireAuthClient() {
  if (!authClient) {
    throw new Error("La autenticaci?n a?n no est? configurada para esta aplicaci?n.")
  }

  return authClient
}
