import { NextRequest, NextResponse } from 'next/server'
import { accountClient, accountConfig } from '@/lib/supabase/account'

export async function GET(request: NextRequest) {
  const config = accountConfig()
  const account = new URL('/compte', config?.origin ?? request.nextUrl.origin)
  const tokenHash = request.nextUrl.searchParams.get('token_hash')
  const code = request.nextUrl.searchParams.get('code')
  const supabase = await accountClient(true)
  account.searchParams.set('statut', 'confirmation')
  if (supabase && tokenHash && tokenHash.length <= 512 && request.nextUrl.searchParams.get('type') === 'email') {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'email' })
    if (!error) account.searchParams.set('statut', 'confirme')
  } else if (supabase && code && code.length <= 512) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) account.searchParams.set('statut', 'confirme')
  }
  return NextResponse.redirect(account, { headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } })
}
