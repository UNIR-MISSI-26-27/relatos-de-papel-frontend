---
name: "Relatos de Papel — Sistema de Diseño"
description: "Sistema de diseño funcional de fidelidad media para la librería online Relatos de Papel (libros físicos y digitales), optimizado para claridad estructural, legibilidad y coherencia entre pantallas."
---

## Overview

Relatos de Papel es una librería online orientada a estudiantes y lectores habituales que necesitan buscar, comparar y comprar libros en formato físico o digital sin fricciones. El sistema adopta un estilo de **wireframe funcional de fidelidad media**: superficies blancas y papel cálido muy sutil, bordes nítidos de `1px`, jerarquía tipográfica clara y ausencia de ornamentos innecesarios. Prioriza la legibilidad de formularios, estados del sistema (stock, cupones, validación, errores de pago) y flujos de navegación consistentes en escritorio y móvil.

## Colors

La paleta combina un grafito cálido de alto contraste (`primary`) para acciones principales y navegación, con un ámbar editorial (`secondary`) reservado para acentos de formato digital, ofertas y estados destacados. Los colores semánticos (`success`, `warning`, `error`) comunican exclusivamente estados del sistema.

```yaml
colors:
  success: "#166534"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#92400E"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#141010"
    on-primary: "#FFFFFF"
    primary-container: "#292524"
    on-primary-container: "#FFFFFF"
    secondary: "#9B4500"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDBCA"
    on-secondary-container: "#532200"
    tertiary: "#4B4644"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#F2F0F0"
    on-tertiary-container: "#303030"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FDF8F7"
    on-background: "#1C1B1B"
    surface: "#FFFFFF"
    surface-dim: "#DDD9D8"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3F2"
    surface-container: "#F1EDEC"
    surface-container-high: "#ECE7E6"
    surface-container-highest: "#E6E1E1"
    on-surface: "#1C1B1B"
    surface-variant: "#EDE0DC"
    on-surface-variant: "#4E4543"
    outline: "#7F7572"
    outline-variant: "#D1C4C1"
    inverse-surface: "#313030"
    inverse-on-surface: "#F4F0EF"
    inverse-primary: "#CDC5C3"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#CDC5C3"
    on-primary: "#342F2E"
    primary-container: "#292524"
    on-primary-container: "#FFFFFF"
    secondary: "#FFB68E"
    on-secondary: "#532200"
    secondary-container: "#AB4C00"
    on-secondary-container: "#FFE2D5"
    tertiary: "#C7C6C6"
    on-tertiary: "#303030"
    tertiary-container: "#252626"
    on-tertiary-container: "#E3E2E2"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#141313"
    on-background: "#E6E1E1"
    surface: "#141313"
    surface-dim: "#141313"
    surface-bright: "#3A3938"
    surface-container-lowest: "#0F0E0E"
    surface-container-low: "#1C1B1B"
    surface-container: "#201F1F"
    surface-container-high: "#2B2A29"
    surface-container-highest: "#363434"
    on-surface: "#E6E1E1"
    surface-variant: "#4E4543"
    on-surface-variant: "#D1C4C1"
    outline: "#9A8E8B"
    outline-variant: "#4E4543"
    inverse-surface: "#E6E1E1"
    inverse-on-surface: "#313030"
    inverse-primary: "#635D5C"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Se utiliza una familia limpia de carácter técnico-editorial: **Karla** para titulares y encabezados de sección, **DM Sans** para cuerpo de texto, formularios y botones, y **DM Mono** para precios tabulares, códigos de pedido, cupones e ISBN.

```yaml
typography:
  display-lg:
    fontFamily: "Karla"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Karla"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Karla"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Karla"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Karla"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "DM Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "DM Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

El sistema emplea una cuadrícula fija de hasta `1200px` centrada en escritorio con 12 columnas y canalones de `24px`, adaptándose fluidamente a una columna en dispositivos móviles (`<768px`) con márgenes laterales de `16px`. Escala estricta de `8px` (con paso medio de `4px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Estrategia de **bordes nítidos de bajo contraste** (estilo wireframe de fidelidad media). Se evitan las sombras paralelas pesadas y los desenfoques. La separación entre capas se resuelve mediante cambio tonal de superficie (`surface` frente a `surface-container-low`) y líneas divisorias de `1px` en `outline-variant`.

## Shapes

Esquinas funcionales ligeramente redondeadas (`6px` por defecto) que transmiten rigor técnico y orden documental, con píldoras completas únicamente para insignias de estado o etiquetas de formato.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Transiciones rápidas y discretas únicamente sobre `opacity`, `color` y `transform` (`120ms` en estados de botón y foco), sin animaciones decorativas ni bucles.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tono de voz:** Claro, directo y servicial en español neutro. Evita expresiones publicitarias vacías; prioriza la información útil (precio, stock, formato físico o digital, plazos).
- **Mayúsculas:** Tipo oración en títulos, botones y menús (*Añadir al carrito*, *Confirmar pago*, *Volver a la tienda*).
- **Etiquetas de acción:** Verbos concretos orientados al resultado (*Buscar libros*, *Aplicar cupón*, *Continuar al pago*, *Reintentar pago*).
- **Estados del sistema:** Todos los errores y vacíos explican qué ocurrió y ofrecen una acción inmediata de recuperación (*Sin stock*, *Cupón inválido*, *Carrito vacío*).
- **Números y moneda:** Formato europeo en euros con coma o punto consistente (`18,90 €`) y fechas en formato `DD/MM/AAAA`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`

## Do's and Don'ts

- **Do:** Usar `tabular-nums` en todos los precios, cantidades, totales y números de pedido.
- **Do:** Distinguir claramente entre formato **Físico** (requiere dirección de envío y seguimiento) y **Digital** (acceso/descarga inmediata sin gastos de envío).
- **Don't:** No usar gradientes decorativos, `backdrop-blur`, sombras pesadas ni animaciones innecesarias.
- **Don't:** No mezclar idiomas en los textos principales; el español es el idioma principal y el selector de idioma permite cambiarlo de forma simulada.
