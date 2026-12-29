# Bloque 7 · Manejo de sesión
**Requisitos:** RF-01, RF-08 · **Mocks:** —

- Cliente Supabase con `flowType: "pkce"`, `persistSession`, `autoRefreshToken`, `detectSessionInUrl: false`.
- Almacenamiento: patrón oficial de Supabase para Expo (clave en SecureStore, sesión cifrada en AsyncStorage).
- Un único proveedor de sesión; rutas protegidas con Expo Router; pantalla de carga mientras se lee.
- Refresco automático solo con la app en primer plano (`AppState`).
- Sesión revocada o caducada: ir a onboarding.
- API: middleware que valida el token con `supabase.auth.getClaims`; `GET /api/v1/me` devuelve el perfil propio.

## Hecho cuando
- Cerrar y abrir la app mantiene la sesión
- Sin token válido, `/me` responde 401
