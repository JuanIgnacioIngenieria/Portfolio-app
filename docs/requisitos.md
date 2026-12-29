# Requisitos · Fase 1 (acceso y sesión)

La columna Bloque remite a `plan.md`.

## Funcionales
| ID | Grupo | Requisito | Bloque |
|---|---|---|---|
| RF-01 | Arranque | Con sesión activa abre el portfolio; sin ella, el onboarding | 7 |
| RF-02 | Onboarding | 3 pantallas, con deslizamiento y botón Siguiente / Comenzar, cada vez que no hay sesión | 2 |
| RF-03 | Registro | Nombre completo, usuario, email, contraseña repetida y edad | 3 |
| RF-04 | Registro | Verificación del email con código de 6 dígitos; sin verificar no se entra | 3 |
| RF-05 | Login | Acceso con email o nombre de usuario y contraseña | 4 |
| RF-06 | Recuperación | Enlace por email para crear una contraseña nueva | 5 |
| RF-07 | Google | Registro y acceso con Google | 6 |
| RF-08 | Sesión | Se mantiene al cerrar y abrir la app | 7 |
| RF-09 | Portfolio | Tras entrar, portfolio vacío según mock | 8 |
| RF-10 | Navegación | Conecta, Tendencias y Perfil muestran "En construcción" | 8 |

## No funcionales
| ID | Tipo | Requisito | Bloque |
|---|---|---|---|
| RNF-01 | Fidelidad | Igual que los mocks | todos |
| RNF-02 | Adaptación | Sin textos cortados ni componentes desproporcionados en cualquier iPhone | todos |
| RNF-03 | Seguridad | AGENTS.md §7 | todos, revisión en 9 |
| RNF-04 | Simplicidad | La solución más sencilla | todos |
| RNF-05 | Plataforma | iOS con Expo Go; interfaz en español | 1 |

## Fuera de la Fase 1
Conexión de cuentas y datos financieros (fases 2 a 4), Tendencias y Perfil.
