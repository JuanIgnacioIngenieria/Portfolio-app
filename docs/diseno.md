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

## Fondos en vídeo

Onboarding y pantallas de acceso usan de fondo un vídeo que entrega el usuario. No se diseña ni se recrea nada: lo que se ve detrás de la tarjeta o el panel en los mocks es ese vídeo.

- `expo-video`, a pantalla completa (`cover`), en bucle, sin sonido ni controles.
- Mientras carga o si falla: color `bg`.
- Archivos en `mobile/assets/video/`: `onboarding-1.mp4`, `-2`, `-3` y `acceso.mp4` (login, registro, recuperar, verificar y nueva contraseña).
- Un solo componente `VideoBackground`. Sin el archivo, usa solo `bg`.

## Tipografía

Fuente del sistema (confirmar con el usuario). Títulos en negrita.

## Acceso (login, registro, recuperar, verificar)

- Tarjeta: margen lateral 16, radio 34, padding 18, centrada sobre el vídeo.
- Título 34; subtítulo 16, centrado.
- Campo: alto 48 (registro 38), radio 16, separación 12 (registro 8), icono 24 a la izquierda, ojo a la derecha.
- Botón principal: alto 50, radio 16, texto 18 en blanco + flecha.
- Botones dobles (Regístrate/Crear cuenta y Google): mitad de ancho cada uno.

## Onboarding

- Vídeo de fondo visible arriba (~65 % del alto); panel `card` abajo, radio superior 36.
- Título 30; subtítulo 18; puntos 14 con separación 12.
- Botón: alto 60, margen 20, radio 20, texto 22, chevron a la derecha.

## Portfolio vacío

Cabecera "Mi Portfolio" + total, botón "Conecta" arriba a la derecha, píldora de variación, anillo, 2 puntos y barra inferior blanca en píldora (pestaña central activa).

## Recursos del usuario

Los 4 vídeos (MP4 H.264, vertical, sin textos ni barra de estado) y el nombre de la fuente. Logo de Google: el oficial.
