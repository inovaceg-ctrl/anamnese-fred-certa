import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { NextResponse, type NextRequest } from 'next/server'

const SUPABASE_URL = "https://fusqpjescampwoyazceu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1c3FwamVzY2FtcHdveWF6Y2V1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxNDc1ODYsImV4cCI6MjA3NTcyMzU4Nn0.dsEq9Gvr9i3H_WVQYa46XvZIsQgL5KjqM7WibRr63UA";

export async function updateSession(request: NextRequest) {
  const response = NextResponse.next({
    request,
  })

  // Get auth tokens from cookies
  const accessToken = request.cookies.get('sb-access-token')?.value
  const refreshToken = request.cookies.get('sb-refresh-token')?.value

  let user = null

  if (accessToken && refreshToken) {
    const supabase = createSupabaseClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
        global: {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      }
    )

    // Try to get user with existing tokens
    const { data } = await supabase.auth.getUser(accessToken)
    user = data?.user

    // If token is expired, try to refresh
    if (!user) {
      const { data: refreshData, error } = await supabase.auth.refreshSession({
        refresh_token: refreshToken,
      })

      if (!error && refreshData.session) {
        user = refreshData.user
        
        // Update cookies with new tokens
        response.cookies.set('sb-access-token', refreshData.session.access_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7, // 1 week
        })
        response.cookies.set('sb-refresh-token', refreshData.session.refresh_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 30, // 30 days
        })
      }
    }
  }

  // Protect dashboard routes
  if (request.nextUrl.pathname.startsWith('/dashboard') && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/auth/login'
    return NextResponse.redirect(url)
  }

  return response
}