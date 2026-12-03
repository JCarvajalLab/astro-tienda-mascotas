# Market-Pet · Tienda de Mascotas (Astro SSR) 🐾

> Plataforma e-commerce para artículos de mascotas construida con **Astro SSR (`@astrojs/node`)**, **Tailwind CSS v4**, **JavaScript nativo** y persistencia en **PostgreSQL (Neon)** con autenticación mediante cookies HTTP-only.

[![Astro](https://img.shields.io/badge/Astro-SSR-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://neon.tech/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## 📌 Estado Actual del Proyecto

Proyecto 3 del portafolio de arquitectura web con Astro (en desarrollo activo — Fase 4: Servidor SSR y Base de Datos):

- **Catálogo & Categorías:** 22 productos organizados por especie y categoría mediante Content Collections (`src/content/productos/`) con respaldo en servidor.
- **Carrito & Checkout:** Carrito persistente en cliente (`CartDrawer.astro`, `/carrito`) y flujo de compra en `/checkout` con validación de RUT chileno, cálculo de Neto e IVA (19%), cupones y emisión de folio de boleta + código de seguimiento.
- **Autenticación & API SSR:** Endpoints en `src/pages/api/` (`/api/productos`, `/api/ordenes`, `/api/auth/{login,register,logout,me}`) con hashing `scryptSync` y cookies firmadas HMAC-SHA256 (`HttpOnly`, `SameSite=Lax`).
- **Base de Datos Relacional:** Esquema SQL en `db/schema.sql` (`usuarios`, `direcciones`, `productos`, `ordenes`, `items_orden`) preparado para PostgreSQL serverless en **Neon** (`@neondatabase/serverless`) y script de inicialización `npm run db:init`.

---

## 🛠️ Arquitectura del Stack

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/stack-diagram-dark.png" />
  <img src="docs/stack-diagram.png" alt="Diagrama de arquitectura del stack de Market-Pet: Astro SSR en Node.js, Tailwind CSS v4, API Routes, Neon PostgreSQL y GitHub Actions" width="100%" />
</picture>

| Capa | Tecnologías |
|---|---|
| **Core & SSR** | [Astro](https://astro.build/) (`@astrojs/node` standalone) · JavaScript ES Modules |
| **Estilos & UI** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) |
| **Base de Datos** | [PostgreSQL](https://www.postgresql.org/) en [Neon](https://neon.tech/) (`@neondatabase/serverless`) |
| **Seguridad & Auth** | `crypto.scryptSync` · Cookies HMAC-SHA256 `HttpOnly` · Consultas SQL parametrizadas |
| **Calidad & CI/CD** | ESLint v9 · Prettier · GitHub Actions |

---

## 💻 Instalación y Ejecución Local

### Requisitos Previos

- [Node.js](https://nodejs.org/) v20+ o v22+
- Cuenta gratuita en [Neon](https://neon.tech/) (opcional en local si se usa el respaldo de Content Collections)

### Pasos

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone https://github.com/JCarvajalLab/astro-tienda-mascotas.git
   cd astro-tienda-mascotas
   npm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   Completa `DATABASE_URL` y `SESSION_SECRET` en `.env` (nunca subas `.env` a GitHub).

3. **Inicializar la base de datos (con `DATABASE_URL` configurada):**
   ```bash
   npm run db:init
   ```

4. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Disponible en `http://localhost:4321`.

### Scripts Disponibles

```bash
npm run dev           # Servidor local de desarrollo SSR
npm run build         # Compilación de producción en ./dist
npm run preview       # Previsualizar compilación local
npm run lint          # Ejecutar ESLint
npm run format:check  # Verificar formato con Prettier
npm run db:init       # Crear tablas y poblar catálogo inicial en PostgreSQL
```

---

## 📂 Estructura del Proyecto

```text
├── .github/workflows/ci.yml   # CI con ESLint, Prettier y Build
├── db/schema.sql              # Esquema relacional PostgreSQL
├── docs/
│   ├── PLAN.md                # Plan de fases del proyecto
│   ├── HISTORIAL.md           # Registro de avance y decisiones
│   ├── stack-diagram.png      # Diagrama de arquitectura (modo claro)
│   └── stack-diagram-dark.png # Diagrama de arquitectura (modo oscuro)
├── scripts/init-db.mjs        # Inicializador y seed de base de datos
├── src/
│   ├── components/            # Componentes UI (Header, Footer, CartDrawer, etc.)
│   ├── content/productos/     # Catálogo base en JSON
│   ├── layouts/               # BaseLayout.astro
│   ├── lib/                   # db.js, auth.js y catalog-server.js
│   ├── pages/                 # Vistas y API endpoints (/api/*)
│   └── utils/                 # Utilidades (validación de RUT)
├── .env.example               # Plantilla de variables de entorno
└── astro.config.mjs           # Configuración de Astro SSR + Tailwind v4
```

---

## 📄 Licencia

Este proyecto está bajo la Licencia **MIT**.
