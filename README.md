# CRM Colegio Hondureño de Economistas

**Autor / Author:** Ean Davila · [Licencia MIT / MIT License](LICENSE)

## Español

CRM nuevo para el Colegio Hondureño de Economistas: gestión de agremiados, cuotas, trámites y comunicación.

**Objetivo.** Reemplazar el sistema actual con un producto hecho desde cero: nueva imagen y funcionamiento, fácil de implementar, mantenible y escalable para que cualquier equipo pueda continuarlo.

**Estado.** POC: búsqueda y ficha de agremiado con saldo, sobre datos ficticios. Stack y motivos en [docs/decisiones.md](docs/decisiones.md).

**Metodología.** Desarrollo asistido con [Claude Code](https://claude.com/claude-code). Criterios en [CLAUDE.md](CLAUDE.md).

**Datos.** Repositorio público sin datos de agremiados ni del Colegio. Los datos reales se guardan solo en `privado/`, fuera de git.

## English

New CRM for the Honduran College of Economists: member management, dues, procedures and communication.

**Goal.** Replace the current system with a product built from scratch: new look and workflow, easy to deploy, maintainable and scalable so any team can take it over.

**Status.** POC: member search and record with balance, on fictitious data. Stack and reasons in [docs/decisiones.md](docs/decisiones.md).

**Method.** Built with [Claude Code](https://claude.com/claude-code). Criteria in [CLAUDE.md](CLAUDE.md).

**Data.** Public repository with no member or College data. Real data lives only in `privado/`, outside git.

## Correr en local / Run locally

Requiere Node 22 y PostgreSQL. / Requires Node 22 and PostgreSQL.

1. `npm install`
2. Copiar `.env.example` a `.env.local` y poner `DATABASE_URL`. / Copy `.env.example` to `.env.local` and set `DATABASE_URL`.
3. `npm run db:push` crea las tablas. / creates the tables.
4. `npm run db:seed` carga 50 agremiados ficticios. / loads 50 fictitious members.
5. `npm run dev` y abrir / and open http://localhost:3000

Sin variables de Supabase el login se omite, solo en desarrollo; en producción la app responde 503. / Without Supabase variables sign-in is skipped, in development only; in production the app returns 503.

## Login con Google / Google sign-in

1. Supabase > Authentication > Providers > Google: activar y pegar el Client ID y secreto de Google Cloud. / enable and paste the Google Cloud client ID and secret.
2. Supabase > Authentication > URL Configuration: agregar / add `https://<dominio>/auth/callback`.
3. En `.env.local` (y en Vercel): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `ALLOWED_DOMAIN`. / In `.env.local` (and Vercel).

Solo entran cuentas `@ALLOWED_DOMAIN`; las demás se cierran al instante. / Only `@ALLOWED_DOMAIN` accounts get in; others are signed out at once.

## Estructura / Structure

```
src/app/   pantallas / screens
src/db/    esquema, conexión y datos ficticios / schema, connection and fictitious data
docs/      decisiones e historias de usuario, sin datos reales / decisions and user stories, no real data
privado/   datos locales sensibles, nunca se suben / sensitive local data, never committed
```
