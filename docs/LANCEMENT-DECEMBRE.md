# NKUMU · Travaux et jalons de décembre 2026

## Une seule base, deux dépôts
- `nkumu-music` : web, préproduction Vercel et futur service catalogue/lecture.
- `nkumu-mobile` : iOS et Android, même catalogue et mêmes droits. Le client Windows réutilisera le lecteur web et le service HTTPS.
- Vercel `nkumu-v2` et `nkumu-v3` : archives, aucune promotion. Un déploiement historique de `nkumu-music` contient un ancien lecteur hybride, des fiches et des médias : reprendre les éléments pertinents sans écraser la branche actuelle. Ne pas copier de masters dans le Git public.

## Lot testable avant les fêtes, cible conditionnelle
1. **4–11 déc. · Socle.** Préproduction unique et séparée, mise à niveau des dépendances web et mobiles, véritable inscription/connexion/récupération, sessions, catalogue pilote et accès audio contrôlé. Préserver la page de maintenance publique jusqu’au feu vert.
2. **12–18 déc. · Parcours.** Tester découverte, recherche, fiche artiste, lecture, file d’attente, favoris persistants et erreurs réseau. Conserver l’identité NKUMU; s’inspirer de la facilité de navigation de Spotify, sans reproduire son interface. Confirmer les crédits et droits de chaque titre, les territoires, extraits, streaming et vente. Démarrer avec un catalogue pilote.
3. **19–23 déc. · Bêta.** Appareil Android, iPhone via TestFlight, Windows via installateur interne : vérifier lecture réelle, reprise après coupure, contraste, clavier et appareils. Produire les vraies captures ensuite.
4. **24–31 déc. · Mise en ligne conditionnelle.** Fiches stores, politique de confidentialité, consentement, suppression de compte, test de restauration et revue des utilisateurs pilotes. Soumettre seulement si les contrôles passent; ne pas promettre le délai de validation des stores. Facebook après feu vert sur le produit.

## Arbitrages
- V1 : écoute, découverte, bibliothèque et un parcours fiable. Vente : activer seulement lorsque le prix, le paiement, la remise du produit, le support et le suivi des versements sont testés ensemble. Certifications, hors-ligne, fonctionnalités DJ avancées et lancements publics séparables.
- Ne pas assimiler un accord de participation à une autorisation pour tous les titres, usages et territoires. Distinguer la diffusion en établissement de l’écoute privée.
- Windows : priorité à la recherche, à la file d’attente, au faible débit et à la reprise sur partage de connexion. Tester une coupure de cinq secondes qui dépasse le tampon au moins une fois; ne pas présenter le fonctionnement hors-ligne comme disponible.
- Avant promotion : comptes propriétaires Expo, Apple et Google confirmés; signatures; historique des tests; monitoring et retour arrière.

## Correctif de cette branche
Le lecteur web restitue deux signaux de test autonomes, sans nom d’artiste. Cet aperçu n’implémente ni authentification ni flux de catalogue commercial.
