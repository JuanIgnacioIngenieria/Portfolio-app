# Plan · Fase 1: acceso y sesión

**Punto actual:** T2.1

## Leyenda

`[ ]` pendiente · `[~]` en curso (solo una) · `[?]` hecha, falta validar · `[x]` terminada · `[!]` bloqueada (anota el motivo)
(USER) = tarea del usuario

## Cómo avanzar

1. Lee "Punto actual", su bloque y la spec enlazada.
2. Marca `[~]`; al terminar, `[x]` o `[?]`, y actualiza "Punto actual".
3. El título del bloque lleva su propia marca. No pases de bloque sin el OK del usuario.
4. Si una tarea (USER) está pendiente, pídela; no la simules.

## [ ] Bloque 1 · Base — [spec](specs/01-base.md)

- [x] T1.1 (USER) Instalar Node y Expo Go
- [x] T1.2 Revisar creacion de proyecto Expo SDK 58 en mobile/
- [x] T1.3 (USER) Abrir la app vacía en el iPhone
- [x] T1.4 Crear API Express con /health
- [!] T1.5 Llamar a /health desde el iPhone (bloqueada: el iPhone no alcanza la API local aunque responde en el ordenador; pendiente revisar red/firewall)
- [x] T1.6 Lint, typecheck, tests, .env.example y Comandos en AGENTS.md
- [x] T1.7 theme/ y helper s()

## [ ] Bloque 2 · Onboarding — [spec](specs/02-onboarding.md)

- [ ] T2.1 (USER) Poner los vídeos en mobile/assets/video/ (mientras, solo color bg)
- [ ] T2.2 Componente VideoBackground y maquetar pantalla 1
- [ ] T2.3 Componente común y pantallas 2 y 3
- [ ] T2.4 Deslizamiento, puntos y botón
- [ ] T2.5 Comenzar → login provisional
- [ ] T2.6 (USER) Validar en iPhone

## [ ] Bloque 3 · Registro y verificación — [spec](specs/03-registro.md)

- [ ] T3.1 (USER) Crear proyecto Supabase y poner claves en .env
- [ ] T3.2 (USER) Elegir y configurar SMTP
- [ ] T3.3 Componentes comunes: vídeo acceso, tarjeta, campo, botón
- [ ] T3.4 Maquetar registro
- [ ] T3.5 (USER) Validar diseño
- [ ] T3.6 Validaciones y tests
- [ ] T3.7 Migración profiles, trigger y RLS
- [ ] T3.8 Endpoint de usuario disponible
- [ ] T3.9 Conectar signUp
- [ ] T3.10 (USER) Aprobar textos de Verificación
- [ ] T3.11 Pantalla de código y reenvío
- [ ] T3.12 (USER) Probar con un correo real

## [ ] Bloque 4 · Login — [spec](specs/04-login.md)

- [ ] T4.1 Maquetar login
- [ ] T4.2 (USER) Validar diseño
- [ ] T4.3 Acceso con email
- [ ] T4.4 Endpoint y acceso con usuario
- [ ] T4.5 Errores, cuenta sin verificar y tests
- [ ] T4.6 (USER) Probar

## [ ] Bloque 5 · Recuperación — [spec](specs/05-recuperacion.md)

- [ ] T5.1 Maquetar Recuperar
- [ ] T5.2 Enviar enlace
- [ ] T5.3 Deep link auth/reset
- [ ] T5.4 (USER) Aprobar pantalla Nueva contraseña
- [ ] T5.5 Guardar contraseña
- [ ] T5.6 (USER) Probar el ciclo completo

## [ ] Bloque 6 · Google — [spec](specs/06-google.md)

- [ ] T6.1 (USER) Crear cliente OAuth y activarlo en Supabase
- [ ] T6.2 Flujo OAuth y vuelta a la app
- [ ] T6.3 Cancelación y errores
- [ ] T6.4 Comprobar perfil y duplicados
- [ ] T6.5 (USER) Probar en iPhone

## [ ] Bloque 7 · Sesión — [spec](specs/07-sesion.md)

- [ ] T7.1 Almacenamiento cifrado
- [ ] T7.2 Proveedor de sesión y carga
- [ ] T7.3 Rutas según sesión
- [ ] T7.4 Refresco y sesión caducada
- [ ] T7.5 Middleware JWT y /me con tests
- [ ] T7.6 (USER) Probar cerrar y abrir

## [ ] Bloque 8 · Portfolio vacío — [spec](specs/08-portfolio-vacio.md)

- [ ] T8.1 Maquetar cabecera y anillo
- [ ] T8.2 Barra inferior
- [ ] T8.3 En construcción
- [ ] T8.4 Cerrar sesión de desarrollo
- [ ] T8.5 (USER) Validar

## [ ] Bloque 9 · Cierre de fase

- [ ] T9.1 Revisar AGENTS.md §7 en todo el código
- [ ] T9.2 Test de acceso entre dos usuarios y revisión de logs
- [ ] T9.3 npm audit
- [ ] T9.4 (USER) Recorrer docs/flujo.md en el iPhone
- [ ] T9.5 (USER) Dar la Fase 1 por cerrada

## Fases siguientes (se detallarán al llegar)

2 Banca tradicional (Flanks) · 3 Banca de inversión · 4 API cripto
