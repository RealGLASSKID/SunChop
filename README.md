# Ziva

Campus food delivery for **Osun State University (UNIOSUN)** — Next.js frontend only.

## Brand
**Ziva** — sun + Nigerian “chop”. Logo: sun with crossed fork & spoon.

## Run
```bash
npm install
npm run dev
```

- http://localhost:3000
- Customer: `/login` · `/signup` · `/account/orders`
- Vendor: `/vendor/login` · `/vendor/dashboard` · `/vendor/register`
- Admin: `/admin`

No public orders list. Auth & payments are UI mocks for backend integration via `src/services/api.ts`.

## Windows setup

If you see `next is not recognized` or `@next/swc-win32-x64-msvc is not a valid Win32 application`:

1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` **on this Windows machine** (do not copy node_modules from another OS)
3. Then `npm run dev` or `npm run build`

Images are served from `/public/assets/`.
