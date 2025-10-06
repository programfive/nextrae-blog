<h1 align="center">nextrae — Blog con Next.js</h1>

Blog minimalista y rápido construido con Next.js, TypeScript y Tailwind CSS. Incluye componentes accesibles con shadcn/ui, configuración de ESLint/Prettier y soporte opcional para autenticación con Supabase.

<p align="center">
  <a href="#caracteristicas"><strong>Características</strong></a> ·
  <a href="#requisitos"><strong>Requisitos</strong></a> ·
  <a href="#instalacion"><strong>Instalación</strong></a> ·
  <a href="#configuracion"><strong>Configuración</strong></a> ·
  <a href="#scripts"><strong>Scripts</strong></a> ·
  <a href="#estructura-del-proyecto"><strong>Estructura</strong></a> ·
  <a href="#desarrollo"><strong>Desarrollo</strong></a> ·
  <a href="#despliegue"><strong>Despliegue</strong></a> ·
  <a href="#resolucion-de-problemas"><strong>Resolución de problemas</strong></a>
</p>
<br/>

## Características

- Next.js 15 con App Router y TypeScript.
- Estilos con Tailwind CSS v4 y diseño responsive.
- Componentes reutilizables con [shadcn/ui](https://ui.shadcn.com/).
- Modo claro/oscuro con `next-themes`.
- ESLint 9 + Prettier ya configurados.
- Importación de rutas con alias `@/*`.
- Integración opcional con Supabase (SSR) para autenticación.

## Requisitos

- Node.js 18 o superior.
- npm o pnpm.

## Instalación

```bash
git clone <URL_DE_TU_REPOSITORIO> nextrae
cd nextrae
npm install
```

## Configuración

1) Copia el archivo de entorno y ajusta las variables necesarias:

```bash
cp .env.example .env.local
```

Variables relevantes (opcional si usas Supabase):

```
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
```

2) Ajusta preferencias del proyecto si lo deseas:

- Linter/formatter: revisa `eslint.config.mjs` y `.prettierrc.json`.
- Tipos/paths: revisa `tsconfig.json`.

## Scripts

- `npm run dev`: Inicia el servidor de desarrollo en `http://localhost:3000`.
- `npm run build`: Genera el build de producción.
- `npm run start`: Inicia la app en modo producción.
- `npm run lint`: Ejecuta ESLint.

## Estructura del proyecto

```
├─ app/                 # Rutas y páginas (App Router)
├─ components/          # Componentes UI (incluye shadcn/ui)
├─ lib/                 # Utilidades (ej: Supabase SSR)
├─ public/              # Archivos estáticos
├─ .vscode/             # Configuración recomendada del editor
├─ eslint.config.mjs    # Configuración ESLint (flat config)
├─ postcss.config.mjs   # Configuración PostCSS
├─ tailwind.config.ts   # Configuración Tailwind CSS
├─ tsconfig.json        # Configuración TypeScript
└─ README.md
```

## Desarrollo

```bash
npm run dev
```

Accede a `http://localhost:3000`.

### Lint y formato

- ESLint está configurado con reglas para TypeScript y Next.js.
- Prettier se usa como formateador. En VS Code, se recomienda habilitar "Format on Save".

## Despliegue

La forma más sencilla es con [Vercel](https://vercel.com/):

1. Crea un nuevo proyecto y conecta este repo.
2. Configura las variables de entorno (si usas Supabase).
3. Despliega. Vercel detectará Next.js automáticamente.

## Resolución de problemas

- Si el build falla por ESLint: asegúrate de tener instalados los plugins configurados en `eslint.config.mjs`.
- Si usas Supabase y no carga: verifica `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en `.env.local`.
- Si Tailwind no aplica estilos: confirma que `app/globals.css` importa las directivas de Tailwind y que `tailwind.config.ts` apunta a tus rutas de contenido.

---

Hecho con ❤️ para el blog "nextrae".
