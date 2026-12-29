# Bloque 4 · Login
**Requisitos:** RF-05 · **Mocks:** `login.png` (estilo: `login-estilo.png`)

Título "Inicia sesión". Subtítulo "Accede a tu portfolio y gestiona tus inversiones."
Campos "Correo, usuario o teléfono" y "Contraseña" (ojo). Enlace "¿Olvidaste tu contraseña?", botón "Iniciar sesión", separador "o", "Regístrate" y "Continuar con Google".

- Con "@": `signInWithPassword` directo a Supabase.
- Sin "@": `POST /api/v1/auth/login-username` `{ username, password }`. La API busca el email con la clave *secret*, inicia sesión y devuelve los tokens; la app usa `setSession`.
- Teléfono: no admitido (el registro no lo recoge). El texto del campo se mantiene.
- Error único: "Usuario o contraseña incorrectos". Rate limit en el endpoint.
- Sin verificar (solo con contraseña correcta): ir a Verificación.

## Hecho cuando
- Entra con email y con usuario
- Contraseña errónea nunca revela el email ni si la cuenta existe
