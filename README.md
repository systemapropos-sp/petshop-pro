# PetShop Pro

Tienda de mascotas fullstack con catálogo, carrito, checkout, panel de administración y tracking de pedidos. Construida con React, Vite, Tailwind CSS, shadcn/ui y Supabase.

## Características

- Catálogo de productos con fotos, precios y categorías
- Carrito de compras funcional (agregar, quitar, cambiar cantidad)
- Checkout que guarda pedidos en Supabase
- Panel de administración para gestionar productos y pedidos
- Tracking de pedidos para clientes
- Autenticación con Supabase Auth
- PWA instalable en móvil
- Funciona offline (cache básico)
- 100% responsive
- Demo data precargada

## Tecnologías

- React 19 + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Supabase (Auth + Database)
- Zustand (estado global)
- React Router v7

## Configuración

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/petshop-pro.git
cd petshop-pro
```

2. Instala dependencias:
```bash
npm install
```

3. Copia el archivo de variables de entorno:
```bash
cp .env.example .env
```

4. Configura tu proyecto Supabase:
- Crea un proyecto en [supabase.com](https://supabase.com)
- Ve a Settings > API y copia la URL y anon key
- Pega estos valores en tu archivo `.env`:
```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

5. Ejecuta las migraciones SQL en Supabase SQL Editor:
- Abre `supabase/migrations/001_initial_schema.sql` y ejecútalo
- Abre `supabase/migrations/002_seed_demo.sql` y ejecútalo (opcional)

6. Configura Auth en Supabase:
- Ve a Authentication > Settings
- Habilita Email provider
- En URL Configuration, configura el Site URL y Redirect URLs

7. Para crear un admin, registra un usuario y actualiza su rol en la tabla `profiles`:
```sql
UPDATE profiles SET role = 'admin' WHERE email = 'tu-email@ejemplo.com';
```

## Desarrollo

```bash
npm run dev
```

La app estará disponible en `http://localhost:3000`

## Build

```bash
npm run build
```

## Demo

Puedes usar el botón "Ver Demo" en la página de login para acceder al catálogo sin crear cuenta.

## Estructura del Proyecto

```
src/
  components/
    ui/           # shadcn/ui components
    layout/       # AdminLayout, PublicLayout
    admin/        # Dashboard, ProductsTable, OrdersTable, etc.
    public/       # Catalog, ProductCard, Checkout, etc.
    shared/       # Navbar, Footer, QRGenerator
  hooks/          # useAuth, useProducts, useOrders
  stores/         # cartStore (Zustand)
  lib/            # supabase client
  types/          # TypeScript types
  pages/          # Login, AdminDashboard, PublicCatalog, TrackOrder
public/
  icons/          # PWA icons
  products/       # Product images
  manifest.json   # PWA manifest
  service-worker.js
```

## Licencia

MIT
