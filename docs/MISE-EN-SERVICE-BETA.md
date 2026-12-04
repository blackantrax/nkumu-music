# NKUMU · Mise en service de la bêta

## État
- Web : branche `nkumu/beta-decembre-lecteur`. Aperçus Vercel uniquement; aucune promotion de la maintenance publique.
- Comptes auditeurs : projet Supabase **NKUMU Beta** distinct de ALL DESTINY. Ne pas réutiliser ses tables ou ses clés. Les comptes de démonstration du tableau artiste ne doivent jamais servir à l’authentification du public.
- Les fichiers audio du Git public restent des signaux de test; ne pas y verser les masters ou données privées.

## Valider un vrai compte en préproduction
1. Vercel : limiter `NKUMU_SUPABASE_URL`, `NKUMU_SUPABASE_PUBLISHABLE_KEY` et `NKUMU_AUTH_ORIGIN` à la préproduction; utiliser uniquement la clé publiable. Faire correspondre l’origine à l’alias stable, sans chemin ni slash requis.
2. Supabase **NKUMU Beta → Authentication → URL Configuration** : régler Site URL sur l’alias stable de la préproduction et ajouter exactement cette origine suivie de `/auth/confirm` dans Redirect URLs. Garder la confirmation d’adresse activée.
3. Pour tester avec un membre de l’organisation uniquement, le serveur courriel intégré suffit lorsque l’adresse est éligible. Pour des testeurs externes, configurer d’abord un SMTP dédié et vérifié (domaine d’envoi, SPF, DKIM, DMARC), puis contrôler aussi les limites de débit et les liens de confirmation. [Guide SMTP officiel](https://supabase.com/docs/guides/auth/auth-smtp).
4. Sur `/compte`, créer un compte pilote, ouvrir le lien de confirmation dans le même navigateur, recharger la page, se déconnecter et se reconnecter. Vérifier qu’un lien invalide est rejeté et que les données ne passent jamais d’un compte à l’autre avant d’ajouter des favoris.
5. Ne pas désactiver l’authentification Vercel pour les aperçus de l’équipe. Pour une bêta externe, créer un périmètre d’accès dédié et valider la réception de courriels externes avant d’inviter qui que ce soit.

## Dépendances et contrôle de mise en ligne
- Web : Node 24; Next.js 16 et React 19 sur versions stables verrouillées. À chaque changement, recréer le lockfile avec npm et vérifier `npm ci`, `npm run build` et `npm audit --omit=dev --audit-level=high`. Examiner les alertes de sécurité et documenter les écarts avant toute promotion. Ne pas publier si le socle n’est plus maintenu.
- Mobile : aligner Expo, React Native, Expo Router et les bibliothèques natives sur **un seul SDK Expo stable et maintenu**. Vérifier avec `npx expo install --check`, `npx expo-doctor`, puis test sur appareils physiques. Remplacer la connexion simulée par l’authentification NKUMU; conserver les jetons dans le stockage sécurisé natif.
- Builds iOS/Android : vérifier les comptes propriétaires et les identifiants d’app, tester d’abord via TestFlight et Google Play interne, puis soumettre après la vérification de la confidentialité, de l’accès pilote, de la récupération de compte et de la lecture. Windows reste un livrable séparé.
- CI : compiler et auditer chaque PR, protéger les branches de production, valider l’aperçu avant promotion et garder un chemin de retour arrière.

## Supabase : gratuit avant de payer
Deux projets actifs gratuits sont possibles pour les comptes éligibles. La bêta NKUMU ne justifie pas à elle seule un changement de forfait. Pour isoler durablement NKUMU préproduction et production en plus d’ALL DESTINY, comparer un forfait Pro, un projet supplémentaire ou une branche dédiée; estimer séparément le trafic audio, les projets/branches et les sauvegardes. [Tarifs officiels](https://supabase.com/pricing). Aucun changement de forfait n’a été approuvé.
