# Bloque 5 · Recuperación de contraseña
**Requisitos:** RF-06 · **Mocks:** `recuperar.png`

"Recupera tu acceso" · "Te enviaremos un enlace para crear una nueva contraseña." · "Correo electrónico" · "Enviar enlace" · "Volver a iniciar sesión".

- `resetPasswordForEmail(email, { redirectTo: Linking.createURL("auth/reset") })`.
- Misma respuesta exista o no la cuenta.
- El enlace se abre en el mismo iPhone (PKCE); `exchangeCodeForSession` y pantalla de nueva contraseña.
- Nueva contraseña (sin mock: proponer y pedir OK): mismo estilo; dos campos con las reglas del registro y "Guardar". Después, cerrar sesión e ir a login.
- Añadir `exps://**` a las Redirect URLs de Supabase solo en desarrollo. El túnel usa HTTPS (`exps`) y Supabase rechaza las URLs con IP: iniciar con `npx expo start --tunnel`.

## Hecho cuando
- El enlace abre la app y la contraseña nueva funciona
- Un enlace caducado muestra error
