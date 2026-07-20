# Achat Group — Frontend

Application React (Vite) du site d'achat groupé : catalogue public, panier, commande (invité ou connecté), et dashboard admin (produits, catégories, commandes, utilisateurs, livraisons).

## Stack

- React 19 + React Router 7
- Redux Toolkit + RTK Query (`src/features/apiSlice.js`) pour tout l'accès aux données de l'API
- Tailwind CSS 4
- Panier persistant en `localStorage` (`src/features/cart/cartSlice.js`)
- Auth JWT : `accessToken` gardé en mémoire Redux (jamais en `localStorage`), `refreshToken` en cookie httpOnly posé par l'API — voir `src/app/AuthInitializer.jsx` et `src/features/apiSlice.js` (`baseQueryWithReauth`)

## Installation

```bash
npm install
cp .env.example .env   # VITE_API_URL doit pointer vers l'API (http://localhost:4000/api par défaut)
npm run dev             # http://localhost:5173
```

L'API (`achat-group-api`) doit tourner en parallèle — voir son README.

## Structure

```
src/
├── app/            # store Redux, AuthInitializer (rafraîchit la session au chargement)
├── features/       # apiSlice (RTK Query) + slices par ressource (products, categories, orders, users, deliveries, auth, cart)
├── routes/         # AppRouter, ProtectedRoute (client connecté), AdminRoute (rôle ADMIN)
├── pages/
│   ├── public/     # Home, Catalogue, ProductDetail, Panier, Checkout, OrderConfirmation, OrderHistory, Login, Register
│   └── admin/      # DashboardHome, Products*, CategoriesList, Orders*, UsersList, DeliveriesList
└── components/
    ├── layouts/    # Header, Footer, PublicLayout, AdminLayout
    └── ui/         # ProductCard, filtres, Pagination, StatusBadge, etc.
```

## Parcours à tester manuellement

1. Accueil : sections "Produits populaires" / "Produits récents" chargées depuis l'API
2. Catalogue (`/produits`) : recherche, filtre catégorie, filtre prix, tri
3. Fiche produit : galerie d'images, quantité, ajout au panier
4. Panier : modification de quantité, suppression, persistance après rechargement de la page
5. Commande invité (`/commande`) sans connexion, puis page de confirmation
6. Inscription / connexion, commande connectée, puis `/mes-commandes`
7. Connexion admin (`admin@achatgroup.com` / `Admin123!`) → `/admin` : CRUD produits/catégories, changement de statut de commande, assignation de livraison à `livreur@achatgroup.com`
