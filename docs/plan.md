# Plan · Fase 1: acceso y sesión

**Punto actual:** Fase 1 terminada (2026-12-30). Siguiente: detallar la Fase 2

## Leyenda

`[ ]` pendiente · `[~]` en curso (solo una) · `[?]` hecha, falta validar · `[x]` terminada · `[!]` bloqueada (anota el motivo)
(USER) = tarea del usuario

## Cómo avanzar

1. Lee "Punto actual", su bloque y la spec enlazada.
2. Marca `[~]`; al terminar, `[x]` o `[?]`, y actualiza "Punto actual".
3. El título del bloque lleva su propia marca. No pases de bloque sin el OK del usuario.
4. Si una tarea (USER) está pendiente, pídela; no la simules.

## [x] Bloque 1 · Base — [spec](specs/01-base.md)

- [x] T1.1 (USER) Instalar Node y Expo Go
- [x] T1.2 Revisar creacion de proyecto Expo SDK 58 en mobile/
- [x] T1.3 (USER) Abrir la app vacía en el iPhone
- [x] T1.4 Crear API Express con /health
- [x] T1.5 Llamar a /health desde el iPhone
- [x] T1.6 Lint, typecheck, tests, .env.example y Comandos en AGENTS.md
- [x] T1.7 theme/ y helper s()

## [x] Bloque 2 · Onboarding — [spec](specs/02-onboarding.md)

- [x] T2.1 (USER) Poner el vídeo único en mobile/assets/videos/background.mp4
- [x] T2.2 Componente VideoBackground y maquetar pantalla 1
- [x] T2.3 Componente común y pantallas 2 y 3
- [x] T2.4 Deslizamiento, puntos y botón
- [x] T2.5 Comenzar → login provisional
- [x] T2.6 (USER) Validar en iPhone

## [x] Bloque 3 · Registro y verificación — [spec](specs/03-registro.md)

- [x] T3.1 (USER) Crear proyecto Supabase y poner claves en .env
- [x] T3.2 (USER) Elegir y configurar SMTP (Gmail, solo para desarrollo; dominio propio antes de publicar)
- [x] T3.3 Componentes comunes: vídeo acceso, tarjeta, campo, botón
- [x] T3.4 Maquetar registro
- [x] T3.5 (USER) Validar diseño
- [x] T3.6 Validaciones y tests
- [x] T3.7 Migración profiles, trigger y RLS (aplicada en Supabase; test de RLS en supabase/tests/)
- [x] T3.8 Endpoint de usuario disponible
- [x] T3.9 Conectar signUp (probado en iPhone: crea cuenta y perfil)
- [x] T3.10 (USER) Aprobar textos de Verificación
- [x] T3.11 Pantalla de código y reenvío
- [x] T3.12 (USER) Probar con un correo real

## [x] Bloque 4 · Login — [spec](specs/04-login.md)

- [x] T4.1 Maquetar login
- [x] T4.2 (USER) Validar diseño
- [x] T4.3 Acceso con email
- [x] T4.4 Endpoint y acceso con usuario
- [x] T4.5 Errores, cuenta sin verificar y tests
- [x] T4.6 (USER) Probar

## [x] Bloque 5 · Recuperación — [spec](specs/05-recuperacion.md)

- [x] T5.1 Maquetar Recuperar
- [x] T5.2 Enviar enlace
- [x] T5.3 Deep link auth/reset (requiere exps://** en las Redirect URLs de Supabase)
- [x] T5.4 (USER) Aprobar pantalla Nueva contraseña
- [x] T5.5 Guardar contraseña
- [x] T5.6 (USER) Probar el ciclo completo

## [x] Bloque 6 · Google — [spec](specs/06-google.md)

- [x] T6.1 (USER) Crear cliente OAuth y activarlo en Supabase
- [x] T6.2 Flujo OAuth y vuelta a la app
- [x] T6.3 Cancelación, errores y login sin cuenta
- [x] T6.4 Comprobar perfil y duplicados
- [x] T6.5 (USER) Probar en iPhone

## [x] Bloque 7 · Sesión — [spec](specs/07-sesion.md)

- [x] T7.1 Almacenamiento cifrado
- [x] T7.2 Proveedor de sesión y carga
- [x] T7.3 Rutas según sesión
- [x] T7.4 Refresco y sesión caducada
- [x] T7.5 Middleware JWT y /me con tests
- [x] T7.6 (USER) Probar cerrar y abrir

## [x] Bloque 8 · Portfolio vacío — [spec](specs/08-portfolio-vacio.md)

- [x] T8.1 Maquetar cabecera y anillo
- [x] T8.2 Barra inferior
- [x] T8.3 En construcción
- [x] T8.4 Cerrar sesión de desarrollo
- [x] T8.5 (USER) Validar

## [x] Bloque 9 · Cierre de fase

- [x] T9.1 Revisar AGENTS.md §7 en todo el código
- [x] T9.2 Test de acceso entre dos usuarios (pasado en Supabase) y revisión de logs
- [x] T9.3 npm audit (API: 0; app: 29 en dependencias indirectas de Expo, Jest y SVG, sin arreglo compatible con SDK 58; revisar al subir de SDK)
- [x] T9.4 (USER) Recorrer docs/flujo.md en el iPhone
- [x] T9.5 (USER) Dar la Fase 1 por cerrada

## Fases siguientes (se detallarán al llegar)

2 Banca tradicional (Flanks) · 3 Banca de inversión · 4 API cripto
