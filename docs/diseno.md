# Diseño · Fase 1

Medidas en pt para un ancho de 390. Estimadas de las imágenes: el mock manda y el usuario valida en su iPhone 12 pro max.

## Escala

`s(x) = x * clamp(anchoPantalla / 390, 0.9, 1.15)`. En pantallas bajas, la zona de imagen se reduce y el contenido hace scroll.

## Colores

Estos valores mandan sobre los que se vean en los mocks.

| Token  | Valor   | Uso                                                                            |
| ------ | ------- | ------------------------------------------------------------------------------ |
| bg     | #0D0E24 | **Único** color de fondo de toda la app                                        |
| coral  | #D64E49 | Todos los botones principales, Conecta, enlaces, punto activo y pestaña activa |
| card   | #F7F6FE | Tarjeta y panel                                                                |
| field  | #EAE8F8 | Campos y botones secundarios                                                   |
| ink    | #0D0D45 | Títulos y texto sobre tarjeta                                                  |
| dotOff | #D2CFEC | Puntos inactivos                                                               |
| green  | #47F878 | Variación (fondo #1D2E36)                                                      |
| ring   | #343259 | Anillo vacío                                                                   |
| muted  | #BDBEDA | Importe dentro del anillo                                                      |

## Fondos en vídeo

Onboarding y pantallas de acceso usan de fondo un vídeo que entrega el usuario. No se diseña ni se recrea nada: lo que se ve detrás de la tarjeta o el panel en los mocks es ese vídeo.

- `expo-video`, a pantalla completa (`cover`), en bucle, sin sonido ni controles.
- Mientras carga o si falla: color `bg`.
- Archivo único en `mobile/assets/videos/background.mp4`, reutilizado como fondo de onboarding y acceso.
- Un solo `VideoBackground` en `_layout.tsx`, detrás de todas las pantallas: precargado con la pantalla de inicio, no se reinicia al navegar; dentro de la app queda tapado y en pausa, y vuelve al cerrar sesión. Las pantallas de acceso son transparentes y cambian con fundido.

## Tipografía

Poppins: `Poppins-ExtraBold.ttf` para títulos, `Poppins-Medium.ttf` para textos y `Poppins-Bold.ttf` para botones.

## Acceso (login, registro, recuperar, verificar)

- Tarjeta: margen lateral 14, radio 34, padding 18, centrada sobre el vídeo.
- Título 30 (registro 32); subtítulo 15 (interlineado 23), en registro 14 (interlineado 21), centrado; texto de campo 14; error 12 en coral. Medidos en el mock de registro con Poppins.
- Campo: alto 48 (registro 38), radio 16, separación 12 (registro 8), icono 24 a la izquierda, ojo a la derecha.
- Botón principal: alto 50, radio 16, texto 18 en blanco + flecha.
- Botones dobles (Regístrate/Crear cuenta y Google): mitad de ancho cada uno, separación 6; en registro, alto 60 y sin flecha.

## Onboarding

- Vídeo de fondo visible arriba (~65 % del alto); panel `card` abajo, radio superior 36.
- Panel: alto mínimo 285 (crece con letra grande), sin margen lateral. Puntos a 166 y botón a 199 del borde superior del panel; 27 bajo el botón.
- Título 28 (interlineado 34); subtítulo 18 (interlineado 28); puntos 14 con separación 12. Saltos de línea como en el mock.
- Botón: alto 60, margen 20, radio 24, texto 22 centrado, chevron a 26 del borde derecho.

## Portfolio vacío

Cabecera "Mi Portfolio" + total, botón "Conecta" arriba a la derecha, píldora de variación, anillo, 2 puntos y barra inferior blanca en píldora (pestaña central activa).

- Título 26 ExtraBold; total 38, porcentaje del anillo 28, píldora 15 e importe 16 en Medium; Conecta 14 Bold.
- Anillo: 184 de diámetro, grosor 34, margen izquierdo 18. Puntos 14, separación 10; inactivo `#46436C`.
- Barra: alto 55, margen lateral 31, sobre la safe area; pestaña activa 82 × 44.
- Conecta va sin icono (decisión del usuario). Iconos de maletín y perfil dibujados según el mock (`PortfolioIcons`).

## Recursos del usuario

El vídeo `background.mp4` (MP4 H.264, vertical, sin textos ni barra de estado) y el nombre de la fuente. Logo de Google: el oficial.
