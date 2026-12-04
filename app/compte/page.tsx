import Link from 'next/link'
import { accountClient, accountConfig } from '@/lib/supabase/account'
import { register, signIn, signOut } from './actions'
import styles from './page.module.css'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Mon compte | NKUMU', robots: { index: false, follow: false } }

const messages = new Map([
  ['infos', 'Indique une adresse valide et un mot de passe de 12 à 72 caractères.'],
  ['indisponible', 'Le service de comptes est temporairement indisponible.'],
  ['limite', 'Trop de tentatives. Réessaie un peu plus tard.'],
  ['courriel', 'Si l’inscription est acceptée, tu recevras un lien de confirmation. Vérifie aussi tes courriels indésirables.'],
  ['connexion', 'Connexion impossible. Vérifie tes identifiants et la confirmation de ton adresse.'],
  ['confirmation', 'Le lien de confirmation est invalide ou a expiré.'],
  ['confirme', 'Ton adresse a été confirmée.'],
  ['deconnexion', 'La déconnexion n’a pas abouti. Réessaie.'],
])

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ statut?: string }> }) {
  const status = (await searchParams).statut
  const configured = !!accountConfig()
  const client = configured ? await accountClient() : null
  const user = client ? (await client.auth.getUser()).data.user : null

  return (
    <main className={styles.main}>
      <Link href="/">← Retour à NKUMU</Link>
      <p className={styles.eyebrow}>NKUMU MUSIC · BÊTA</p>
      <h1>Mon compte</h1>
      <p>Ton espace pour retrouver la musique que tu aimes.</p>
      {status && messages.has(status) && <p role="status" className={styles.notice}>{messages.get(status)}</p>}
      {!configured ? <p className={styles.notice}>Les inscriptions ne sont pas encore ouvertes sur cet aperçu.</p>
        : user ? <div className={styles.card}>
          <h2>Tu es connecté</h2><p>{user.email}</p>
          <form action={signOut}><button className="btn btn-gold" type="submit">Se déconnecter</button></form>
        </div> : <div className={styles.grid}>
          <form className={styles.card} action={register}>
            <h2>Créer un compte</h2>
            <label>Courriel<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            <label>Mot de passe<input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={72} required /></label>
            <p>12 caractères minimum.</p>
            <button className="btn btn-gold" type="submit">Créer mon compte</button>
          </form>
          <form className={styles.card} action={signIn}>
            <h2>Se connecter</h2>
            <label>Courriel<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            <label>Mot de passe<input name="password" type="password" autoComplete="current-password" maxLength={72} required /></label>
            <button className="btn btn-gold" type="submit">Se connecter</button>
          </form>
        </div>}
    </main>
  )
}
