import 'server-only'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export function accountConfig() {
  const url = process.env.NKUMU_SUPABASE_URL
  const key = process.env.NKUMU_SUPABASE_PUBLISHABLE_KEY
  const origin = process.env.NKUMU_AUTH_ORIGIN
  if (!url || !key?.startsWith('sb_publishable_') || !origin) return null
  try {
    const backend = new URL(url)
    const app = new URL(origin)
    if (backend.protocol !== 'https:' || app.protocol !== 'https:' ||
      backend.username || backend.password || app.username || app.password ||
      backend.pathname !== '/' || app.pathname !== '/' ||
      backend.search || backend.hash || app.search || app.hash) return null
    return { url: backend.origin, key, origin: app.origin }
  } catch { return null }
}

export async function accountClient(writeCookies = false) {
  const config = accountConfig()
  if (!config) return null
  const store = await cookies()
  return createServerClient(config.url, config.key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (values) => {
        if (writeCookies) for (const { name, value, options } of values) {
          store.set(name, value, { ...options, secure: true, httpOnly: true, sameSite: 'lax' })
        }
      },
    },
  })
}
