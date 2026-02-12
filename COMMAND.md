# Commandes du Projet

## Création du Projet Laravel

```bash
composer create-project laravel/laravel mid-box
cd mid-box
```

## Dépendances PHP (Backend)

Installation des paquets Composer nécessaires :

```bash
composer require inertiajs/inertia-laravel
composer require tightenco/ziggy
```

## Dépendances JavaScript (Frontend)

Installation des paquets NPM pour React, Inertia, et les outils UI :

### Framework et Inertia

```bash
npm install @inertiajs/react react react-dom
npm install ziggy-js
```

### UI et Animations

```bash
npm install lucide-react framer-motion
```

### Outils de Développement (Vite, Tailwind CSS 4)

```bash
npm install -D tailwindcss @tailwindcss/vite @tailwindcss/forms
npm install -D vite @vitejs/plugin-react laravel-vite-plugin
npm install -D axios concurrently
```

# installation initial 
composer install

php artisan key:generate

php artisan config:clear
php artisan cache:clear

# Installer postgresql sur le nouveau ordi
https://www.postgresql.org/download/windows/

ensuite faire : services.msc
et psql -U postgres

# Installer shadcn ui 

npx shadcn@latest init

npx shadcn@latest add dialog
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add textarea

# Installer sonner
npm install sonner






## Lancement du serveur de développement

Pour lancer le serveur Laravel et Vite en parallèle :

```bash
npm run dev
```

