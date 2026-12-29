# Bloque 6 · Google
**Requisitos:** RF-07 · **Mocks:** `login.png`, `registro.png`

- `signInWithOAuth({ provider: "google", options: { redirectTo: Linking.createURL("auth/callback"), skipBrowserRedirect: true } })`.
- Abrir con `WebBrowser.openAuthSessionAsync`; al volver, `exchangeCodeForSession`.
- Cancelar: volver sin mensaje de error.
- El mismo email verificado no crea un usuario duplicado.
- Perfil de Google: nombre; `username` y `age` quedan vacíos (no hay pantalla para pedirlos).
- El usuario crea el cliente OAuth en Google Cloud y lo activa en Supabase: guíale paso a paso.

## Hecho cuando
- Alta y acceso en el iPhone con Expo Go
- Cancelar no rompe nada
