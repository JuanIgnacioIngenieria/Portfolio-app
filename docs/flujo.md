# Flujo de navegación · Fase 1
Imagen original (incluye pantallas de fases futuras): `mocks/flujo-completo.png`.

```mermaid
flowchart LR
  A[Abrir app] --> B{¿Sesión activa?}
  B -- No --> O1[Onboarding 1] --> O2[Onboarding 2] --> O3[Onboarding 3] -- Comenzar --> L[Inicio de sesión]
  B -- Sí --> P[Portfolio vacío]
  L <--> R[Registro]
  L <--> C[Recuperar contraseña]
  R -- Crear cuenta --> V[Verificar email] --> P
  R -- Google --> P
  L -- Entrar o Google --> P
  C -- enlace del correo --> N[Nueva contraseña] --> L
  P -- "Conecta / Tendencias / Perfil" --> E[En construcción]
```
