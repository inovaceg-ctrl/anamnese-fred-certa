import { createClient as createSupabaseClient } from '@supabase/supabase-js'

const SUPABASE_URL = "https://fusqpjescampwoyazceu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1c3FwamVzY2FtcHdveWF6Y2V1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxNDc1ODYsImV4cCI6MjA3NTcyMzU4Nn0.dsEq9Gvr9i3H_WVQYa46XvZIsQgL5KjqM7WibRr63UA";

let client: ReturnType<typeof createSupabaseClient> | null = null

export function createClient() {
  if (client) return client
  
  client = createSupabaseClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    }
  )
  
  return client
}