'use server'

import { redirect } from 'next/navigation'
import { accountClient, accountConfig } from '@/lib/supabase/account'

function credentials(form: FormData, signup = false) {
  const email = form.get('email')
  const password = form.get('password')
  if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      password.length > 72 || password.length < (signup ? 12 : 1)) return null
  return { email: email.trim().toLowerCase(), password }
}

export async function register(form: FormData) {
  const data = credentials(form, true)
  if (!data) redirect('/compte?statut=infos')
  const config = accountConfig()
  const supabase = await accountClient(true)
  if (!config || !supabase) redirect('/compte?statut=indisponible')
  const { error } = await supabase.auth.signUp({
    ...data,
    options: { emailRedirectTo: new URL('/auth/confirm', config.origin).href },
  })
  if (error?.status === 429) redirect('/compte?statut=limite')
  if (error && error.status && error.status >= 500) redirect('/compte?statut=indisponible')
  // Keep responses generic so this form does not disclose which emails already have an account.
  redirect('/compte?statut=courriel')
}

export async function signIn(form: FormData) {
  const data = credentials(form)
  if (!data) redirect('/compte?statut=connexion')
  const supabase = await accountClient(true)
  if (!supabase) redirect('/compte?statut=indisponible')
  const { error } = await supabase.auth.signInWithPassword(data)
  if (error) redirect('/compte?statut=connexion')
  redirect('/compte')
}

export async function signOut() {
  const supabase = await accountClient(true)
  const result = await supabase?.auth.signOut({ scope: 'local' })
  if (result?.error) redirect('/compte?statut=deconnexion')
  redirect('/compte')
}
