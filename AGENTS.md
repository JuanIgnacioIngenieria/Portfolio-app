# AGENTS.md — App de portfolio financiero · Fase 1

App móvil para ver en un solo portfolio los activos financieros del usuario.
**Fase 1:** onboarding, registro, login (email y Google), recuperación, sesión y portfolio vacío.
Tú programas. El usuario decide producto y diseño.

## 1. Archivos (lee solo lo que toque)
| Archivo | Cuándo |
|---|---|
| `docs/plan.md` | Al empezar cada sesión: "Punto actual" y su bloque |
| `docs/specs/NN-*.md` | Solo la del bloque en curso |
| `docs/diseno.md` | Al hacer UI |
| `docs/mocks/<pantalla>.png` | Solo la pantalla que toques |
| `docs/requisitos.md`, `docs/flujo.md` | Si dudas del alcance o la navegación |

No abras `mocks/flujo-completo.png` salvo que `flujo.md` no baste.
Conflicto: seguridad > spec > mock > requisitos. Avisa; no lo resuelvas en silencio.
Si falta un dato, pregunta, no inventes, y anota la respuesta en la spec.

## 2. Alcance
- Solo la Fase 1. No prepares código para bancos, inversión ni cripto.
- Conecta, Tendencias y Perfil: solo "En construcción".
- Las mejoras se proponen en una línea, no se programan.

## 3. Stack
| Capa | Elección |
|---|---|
| Lenguaje | TypeScript `strict` |
| App | React Native, Expo **SDK 58**, Expo Router; probada con Expo Go en iOS |
| API | Node.js 24 LTS, Express 5, Zod |
| Auth | Supabase Auth (email, Google OAuth, PKCE) |
| BBDD | PostgreSQL en Supabase; migraciones con Supabase CLI |
| Tests | `jest-expo` (app), `node:test` (API) |

Dependencias aprobadas:
- App: `@supabase/supabase-js`, `expo-secure-store`, `@react-native-async-storage/async-storage`, `aes-js`, `react-native-get-random-values`, `expo-web-browser`, `expo-linking`, `react-native-safe-area-context`, `react-native-svg`, `lucide-react-native`, `expo-video`, `zod`.
- API: `express`, `@supabase/supabase-js`, `zod`, `helmet`, `cors`, `express-rate-limit`.

- Instala en la app con `npx expo install`. No subas de SDK sin permiso.
- Solo librerías compatibles con Expo Go; si no, detente y pregunta.
- Estructura: `mobile/` (`src/app/`, `src/components/`, `src/lib/`, `src/theme/`, `assets/`), `api/src/` (routes, middleware, services), `supabase/migrations/`, `docs/`.

## 4. Simplicidad (regla principal)
- La solución más sencilla que cumpla spec y seguridad.
- Usa lo que ya dan la plataforma, Expo y Supabase antes de escribir código propio.
- Sin abstracciones "para el futuro", sin librería de estado global, sin Docker ni microservicios.
- Si algo crece más de lo esperado, para y propón otra vía.

## 5. Buenas prácticas
- Componentes y funciones pequeños; código en inglés, textos de UI en español.
- Sin `any`, código muerto ni `console.log`.
- Estados de carga y error en todo lo asíncrono; evita dobles envíos.
- API bajo `/api/v1`; errores `{ error: { code, message } }`.
- Tests en validación, auth y permisos.
- Commits pequeños (Conventional Commits) con typecheck, lint y tests en verde.

## 6. UI
- Idéntica a los mocks: textos, colores, proporciones e iconos. No añadas ni quites nada.
- Valores solo en `theme/` (ver `diseno.md`, que manda sobre los colores del mock). Componentes compartidos.
- Los fondos de onboarding y acceso son vídeos del usuario: no diseñes ilustraciones.
- Adaptable: flexbox, safe areas, scroll y teclado sin tapar campos; `maxFontSizeMultiplier`; zonas táctiles ≥ 44 pt (usa `hitSlop` si el elemento es menor).
- La barra de estado es la del sistema: no la dibujes.

## 7. Seguridad (habrá auditoría)
- Secretos solo en `.env` (ignorado); mantén `.env.example` sin valores.
- App: solo URL de Supabase, clave *publishable* y URL de la API. La clave *secret* solo en la API.
- Sesión cifrada en el móvil.
- La API verifica el JWT; el ID de usuario sale del token.
- RLS en todas las tablas.
- Valida toda entrada con Zod; rate limiting, `helmet`, CORS restrictivo.
- Errores genéricos; nunca reveles si una cuenta existe (salvo disponibilidad de nombre de usuario en el registro).
- Sin contraseñas, códigos, tokens ni datos personales en logs.
- HTTPS fuera de la red local de desarrollo.

## 8. Autonomía
Decide tú: implementación, nombres, estructura interna, tests.
Pregunta antes: claves y paneles externos, cambios de producto o diseño, dependencias no aprobadas, borrados, cambios en BBDD remota (también por MCP) y cualquier coste.
Al pedir algo: qué, por qué, pasos y en qué archivo ponerlo. Nunca pidas claves por el chat.

## 9. Ahorro de tokens
- Busca antes de abrir; lee solo lo necesario y no releas. Nada de `node_modules`, lockfiles ni builds.
- Respuestas breves; edita fragmentos, no reescribas archivos; no crees documentación no pedida.
- Cierre de tarea (máx. 5 líneas): qué cambió, cómo probarlo, qué falta.

## 10. Forma de trabajo
Una tarea de `docs/plan.md` cada vez, siguiendo su leyenda.

## Comandos
- App: `cd mobile`, `npm install`, `npm run typecheck`, `npm test`, `npm run lint`, `npm start`.
- API: `cd api`, `npm install`, `npm run typecheck`, `npm test`, `npm start`.
