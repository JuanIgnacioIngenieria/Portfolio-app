# Bloque 6 · Google
**Requisitos:** RF-07 · **Mocks:** `login.png`, `registro.png`

- `signInWithOAuth({ provider: "google", options: { redirectTo: Linking.createURL("auth/callback"), skipBrowserRedirect: true } })`.
- Abrir con `WebBrowser.openAuthSessionAsync`; al volver, `exchangeCodeForSession`.
- Cancelar: volver sin mensaje de error.
- Solo "Registro" crea cuentas. En "Login", si no existe: "No se ha encontrado ningún usuario con este correo." Supabase la crea igualmente al volver de Google, así que `POST /api/v1/auth/google-login` (con el JWT) la borra si la acaba de crear ese mismo acceso.
- El mismo email verificado no crea un usuario duplicado.
- Perfil de Google: nombre; `username` y `age` quedan vacíos (no hay pantalla para pedirlos; decidido por el usuario: sin mínimo de edad con Google en esta fase, a revisar si la legislación lo exige).
- El usuario crea el cliente OAuth en Google Cloud y lo activa en Supabase: guíale paso a paso.

## Hecho cuando
- Alta y acceso en el iPhone con Expo Go
- Cancelar no rompe nada
