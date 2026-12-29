# Bloque 1 · Base del proyecto
**Requisitos:** RNF-05 · **Mocks:** —

- Proyecto Expo SDK 58 en `mobile/` con Expo Router; API Express en `api/`; carpeta `supabase/`.
- `GET /api/v1/health` → `{ "ok": true }`.
- `theme/` con los tokens de `diseno.md` y el helper `s()`.
- Variables: app `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_KEY`, `EXPO_PUBLIC_API_URL`; API `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `PORT`.
- En desarrollo `EXPO_PUBLIC_API_URL` es la IP local del ordenador (el iPhone en la misma wifi).

## Hecho cuando
- La app abre en Expo Go y recibe respuesta de `/health`
- Typecheck, lint y tests en verde
