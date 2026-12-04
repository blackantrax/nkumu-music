import { createServerClient } from '@supabase/ssr'
import { NextRequest, NextResponse } from 'next/server'
import { accountConfig } from '@/lib/supabase/account'

export async function proxy(request: NextRequest) {
  const config = accountConfig()
  let response = NextResponse.next({ request })
  if (!config) return response
  const client = createServerClient(config.url, config.key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (values) => {
        for (const { name, value } of values) request.cookies.set(name, value)
        response = NextResponse.next({ request })
        for (const { name, value, options } of values) {
          response.cookies.set(name, value, { ...options, secure: true, httpOnly: true, sameSite: 'lax' })
        }
      },
    },
  })
  await client.auth.getUser()
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}

export const config = { matcher: ['/compte'] }
