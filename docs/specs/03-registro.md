# Bloque 3 · Registro y verificación
**Requisitos:** RF-03, RF-04 · **Mocks:** `registro.png` (estilo: `registro-estilo.png`)

## Pantalla
Título "Regístrate". Subtítulo "Crea tu cuenta y empieza a controlar tus inversiones."
Botones "Crear cuenta" y "Continuar con Google" (este se activa en el bloque 6).

| Campo | Regla | Teclado |
|---|---|---|
| Nombre completo | 2–80 caracteres | texto |
| Nombre de usuario | 3–20, `a-z 0-9 _ .`, único, en minúsculas | sin autocorrección |
| Correo electrónico | email válido | email |
| Contraseña | 8–72, letras y números; botón ojo | segura |
| Repetir contraseña | igual a la anterior | segura |
| Edad | entero, 18–120 | numérico |

Error bajo el campo o sobre el botón, en español.

## Datos
Tabla `profiles`: `id uuid pk → auth.users on delete cascade`, `full_name text`, `username citext unique null`, `age smallint null check (age between 18 and 120)`, `created_at`.
RLS: cada usuario lee y actualiza solo su fila. Trigger en `auth.users` que la crea desde los metadatos del registro.

## API
`POST /api/v1/auth/username-available` `{ username }` → `{ available }`. Con rate limit.

## Verificación (pantalla sin mock: textos aprobados por el usuario)
Mismo vídeo de fondo y tarjeta que Recuperar. "Verifica tu correo" · "Introduce el código de 6 dígitos que te hemos enviado." · campo · "Verificar" · "Reenviar código" (espera 60 s) · "¿No te llega el código? Si ya tienes cuenta, inicia sesión." (siempre visible; lleva al login).
- `signUp` + `verifyOtp({ type: "email" })`; plantilla de correo con `{{ .Token }}`.
- Un email ya registrado se trata igual que uno nuevo.
- Requiere SMTP propio configurado en Supabase.

## Hecho cuando
- Cuenta creada y verificada con un correo real
- Código erróneo o caducado muestra error
- Usuario repetido y edad inválida se rechazan
- Test de RLS
