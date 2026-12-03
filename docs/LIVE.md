# Mode téléphone (« comme Kahoot ») : mise en place

Les participants scannent un QR code (ou tapent le code à 6 caractères) et répondent depuis leur téléphone. Les nuages de mots, sondages et quiz s'affichent en direct sur les slides ; les quiz donnent des points selon la rapidité, avec un podium à la fin. Décision : ADR-016.

**Sans configuration, rien ne change** : le mode salle (main levée, saisie par le formateur) reste le fonctionnement par défaut et le plan B.

## Ce qu'il faut (une seule fois)

### 1. Supabase : la base de données en ligne qui reçoit les réponses

1. Créer un compte sur [supabase.com](https://supabase.com), puis **New project** (offre gratuite, région Europe, par ex. Paris ou Francfort). Garder le mot de passe de la base pour soi.
2. Dans le projet : **SQL Editor → New query**, coller tout le contenu de `supabase/live-schema.sql`, puis **Run**. Le message attendu : « Success. No rows returned ». Le script peut être relancé sans risque après une mise à jour.
3. **Project Settings → API** : noter l'**URL du projet** et la **clé publique** (`anon` ou `sb_publishable_…`).
   ⚠️ Jamais la clé `service_role` / `secret` : le site n'en a pas besoin, toute la sécurité passe par des fonctions SQL.

### 2. Les clés, en local

Copier `.env.example` en `.env.local` (ce fichier n'est jamais commité) et remplir :

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=la-clé-publique
```

Ne colle jamais une clé dans une conversation. Relancer ensuite `npm run dev`.

### 3. Vercel : indispensable, car un téléphone ne peut pas ouvrir `localhost`

1. Fusionner la branche dans `main` puis pousser sur GitHub (`MattheoLe/mattheo-factory`).
2. Sur [vercel.com](https://vercel.com) : **Add New → Project**, importer le dépôt. Next.js est détecté tout seul.
3. **Environment Variables** : ajouter `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` et `NEXT_PUBLIC_SITE_URL` (l'adresse du site, par ex. `https://mattheo-factory.vercel.app`), puis redéployer.

## Le jour J

1. Configurateur de la formation (V2) → cocher **Réponses par téléphone** → Lancer la session.
2. La vue présentateur affiche le **code de la séance** et un bouton **Nouveau code** (efface les réponses des téléphones).
3. Chaque nuage de mots, sondage ou quiz affiche le QR code quand sa slide est à l'écran. Les téléphones suivent tout seuls : « Regardez l'écran » entre deux activités.
4. Quiz : 20 secondes par question, la touche suivante révèle la réponse et la répartition des votes ; chaque téléphone affiche son résultat et son rang. Le podium arrive après le quiz final.

**Plan B** : si le réseau lâche, les boutons + / − et le champ de saisie du mode salle restent disponibles sur chaque slide.

## Tests avant la première session

- **Test de charge** (60 joueurs simulés, 3 questions, sur la vraie base, puis suppression) :

  ```
  node scripts/live-load-test.mjs 60 3
  ```

  Réussi si : 0 erreur, et des réponses en moins de 300 ms environ.
- **QR code** : le scanner avec un téléphone et vérifier qu'il ouvre l'adresse **en ligne** (pas `localhost`).
- **Déroulé complet** avec 2 ou 3 téléphones : nuage de mots → slide de résultats, baromètre, un quiz avec révélation, le podium.
- **Projecteur** : le code et le QR code doivent rester lisibles depuis le fond de la salle.

## Données et sécurité

- Anonyme : un pseudo (facultatif) et les réponses, rien d'autre. Les séances (pseudos, réponses, scores) sont supprimées automatiquement après 48 h : à chaque création de séance et toutes les heures (`pg_cron`). Chaque séance porte un identifiant de présentation (`deck`), pour réutiliser le même projet Supabase (`quiz-live`) pour toutes les présentations. Règles d'usage : skill `supabase-quiz-live`.
- Les téléphones ne reçoivent jamais la bonne réponse avant la révélation. Les points sont calculés par la base, pas par le téléphone.
- L'écran projeté connaît les bonnes réponses (elles sont dans les slides) : pour un quiz à enjeu (lots, notes), quelqu'un d'habile pourrait les lire dans le code de la page.
- Un projet Supabase gratuit suffit pour quelques dizaines de participants. Au-delà de 200 simultanés, vérifier les limites « Realtime » du plan (les téléphones ont de toute façon un rafraîchissement de secours toutes les 3 secondes).
