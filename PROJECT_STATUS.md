# Informe técnico del estado actual: Relatos de Papel

**Fecha de revisión:** 15 de diciembre de 2026  
**Alcance:** inspección de los archivos existentes y ejecución de `npm.cmd run build` y `npm.cmd run lint`. No se han modificado archivos de aplicación. Este informe es el único archivo creado en esta revisión.

## 1. Resumen ejecutivo

1. **Qué tenemos:** una SPA React/Vite con una estructura por capas, siete rutas, layout común, autenticación local, carrito compartido, dos libros de ejemplo y datos simulados de usuario y pedido. Las vistas son prototipos funcionales mínimos, no pantallas terminadas.
2. **Qué funciona comprobado:** compilación de producción y ESLint finalizan correctamente. El código conecta los proveedores globales, los enlaces, el acceso condicional de Navbar, el formulario de login, el carrito persistido y la protección declarativa de rutas. La compilación y lint no equivalen a una prueba interactiva de esos flujos.
3. **Qué está pendiente:** no hay pruebas automatizadas ni comprobación en navegador de rutas, persistencia o interacciones. Faltan búsqueda, diseño final, checkout/creación de pedidos, formularios de perfil, catálogo extenso, accesibilidad completa y tolerancia a datos locales corruptos o incompatibles. Los directorios de componentes por dominio están vacíos.
4. **¿Se puede repartir el trabajo?:** sí, como primera iteración por archivos. Antes de trabajar en paralelo conviene acordar quién mantiene contratos y permitir cambios coordinados en las páginas/contextos compartidos. El reparto escrito en `DEVELOPMENT.md` presenta un conflicto: el primer integrante incluye `AppRouter.jsx`, propiedad compartida necesaria para integrar rutas.
5. **Siguiente paso por integrante:** definir interfaces de integración breves y empezar en ramas separadas: autenticación/layout; catálogo; carrito/checkout; perfil/pedidos. Revisar la tabla de la sección 11 para los archivos compartidos y dependencias.

## 2. Árbol actual de archivos relevantes

Se omiten `node_modules/` y `dist/` (artefacto generado por build). `design/stitch-code/` contiene 12 HTML de referencia y un documento de sistema visual.

```text
relatos-de-papel-frontend/
├── design/
│   └── stitch-code/
│       ├── a._p_gina_principal/code.html
│       ├── b._resultados_de_b_squeda/code.html
│       ├── c._detalle_del_libro/code.html
│       ├── d._carrito_de_compra/code.html
│       ├── e._registro_de_usuario/code.html
│       ├── f._inicio_de_sesi_n/code.html
│       ├── g._recuperaci_n_de_contrase_a/code.html
│       ├── h._procesamiento_del_pedido/code.html
│       ├── i._selecci_n_del_m_todo_de_pago/code.html
│       ├── j._pago_fallido/code.html
│       ├── k._confirmaci_n_de_compra/code.html
│       ├── l._historial_de_pedidos/code.html
│       └── relatos_de_papel_sistema_de_dise_o.md
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                 # imágenes y recursos del starter de Vite
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── books/              # existe, vacío
│   │   ├── cart/               # existe, vacío
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── Modal.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   └── Navbar.jsx
│   │   └── orders/             # existe, vacío
│   ├── contexts/
│   │   ├── AuthContext.js       # objeto Context
│   │   ├── AuthContext.jsx     # proveedor/estado
│   │   ├── CartContext.js      # objeto Context
│   │   └── CartContext.jsx     # proveedor/estado
│   ├── data/
│   │   ├── books.js
│   │   ├── orders.js
│   │   └── users.js
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useCart.js
│   ├── pages/
│   │   ├── BookPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── CatalogPage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── ProfilePage.jsx
│   ├── routes/
│   │   ├── AppRouter.jsx
│   │   └── ProtectedRoute.jsx
│   ├── services/
│   │   ├── authService.js
│   │   └── bookService.js
│   ├── styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   ├── responsive.css
│   │   └── variables.css
│   ├── App.css                 # CSS sobrante del starter; ya no se importa
│   ├── App.jsx                 # proveedores globales y router
│   ├── index.css               # imports de estilos de src/styles
│   └── main.jsx                # punto de montaje React StrictMode
├── DEVELOPMENT.md             # contratos y reparto propuesto
├── PROJECT_STATUS.md           # este informe
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md                   # README original de React/Vite
└── vite.config.js
```

Los directorios `src/components/books`, `cart` y `orders` están creados, pero no contienen componentes aún. Los servicios y datos no tienen pruebas o validación de esquema.

## 3. Arquitectura y organización

- `src/main.jsx` monta React en `#root` y envuelve `App` en `StrictMode`.
- `src/App.jsx` configura `BrowserRouter`, luego `AuthProvider` y `CartProvider`, y finalmente monta `AppRouter`. Así ambos contextos están disponibles para todas las rutas.
- `routes/` declara la tabla de URLs y el guard de rutas.
- `pages/` compone cada pantalla. No hay separación de layouts por sección ni carga diferida.
- `components/common/` y `components/layout/` contienen UI compartida. Los directorios de dominio están vacíos.
- `contexts/` almacena estado compartido; `hooks/` expone sus APIs y arroja error si se consume fuera de su proveedor.
- `services/` encapsula acceso local a fixtures; no existe backend, API HTTP ni capa de persistencia remota.
- `data/` contiene arrays pequeños importados directamente por páginas/servicios.
- `styles/` separa tokens CSS, estilos base, elementos visuales y un breakpoint responsive.

### Dependencias declaradas

`package.json` declara:

| Paquete                                                    | Uso actual                                                          |
| ---------------------------------------------------------- | ------------------------------------------------------------------- |
| `react`, `react-dom`                                       | UI y montaje SPA                                                    |
| `react-router-dom`                                         | BrowserRouter, Routes, Link, navegación, parámetros y redirecciones |
| `lucide-react`                                             | Declarado, pero no aparece importado en el código `src/` actual     |
| `vite`, `@vitejs/plugin-react`                             | servidor de desarrollo, build y transformación React                |
| `eslint`, `@eslint/js`, `globals`                          | análisis estático y globals del navegador                           |
| `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | reglas de hooks y Fast Refresh                                      |
| `@types/react`, `@types/react-dom`                         | paquetes de tipos; la aplicación es JS/JSX y no usa TypeScript      |

No se declara framework de pruebas, cliente HTTP, librería de formularios, estado externo ni estilos CSS-in-JS.

## 4. Enrutamiento

`AppRouter.jsx` anida todas las páginas dentro de `MainLayout`. Las rutas de checkout y perfil son hijas de una ruta sin `path` que renderiza `ProtectedRoute`.

| URL            | Página         | Acceso    | Comportamiento implementado                                                                                                                                                                             |
| -------------- | -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | `LandingPage`  | Público   | Presentación mínima y enlace a `/books`.                                                                                                                                                                |
| `/login`       | `LoginPage`    | Público   | Formulario local. Si hay sesión muestra un mensaje. Al login navega a `location.state.from.pathname` o `/profile`.                                                                                      |
| `/books`       | `CatalogPage`     | Público   | Muestra los dos libros del fixture y permite añadirlos al carrito.                                                                                                                                      |
| `/books/:id`   | `BookPage`     | Público   | Busca por `id` directamente en el array; presenta el libro o un mensaje si no existe. Permite añadir al carrito si lo encuentra.                                                                        |
| `/checkout`    | `CheckoutPage` | Protegido | Sin sesión, `ProtectedRoute` hace `Navigate` a `/login` con `replace` y conserva `location` completo en `state.from`. Con sesión, muestra/edita las líneas del carrito. No procesa pago ni crea pedido. |
| `/profile`     | `ProfilePage`  | Protegido | Muestra el usuario actual y todos los pedidos del fixture (no filtrados por usuario).                                                                                                                   |
| cualquier otra | `NotFoundPage` | Público   | Mensaje y enlace a `/`.                                                                                                                                                                                 |

El guard y la página de login están conectados en código. No se realizó una prueba de navegación en navegador ni una prueba automatizada que confirme las redirecciones en ejecución.

## 5. Autenticación

### Componentes del módulo

- `contexts/AuthContext.js` crea y exporta `AuthContext` con valor inicial `null`.
- `contexts/AuthContext.jsx` inicializa `user` desde `authService.getCurrentUser()`. Publica `{ user, isAuthenticated, login, logout }`. `login` llama al servicio y actualiza estado; `logout` limpia servicio y estado.
- `hooks/useAuth.js` devuelve el contexto y lanza un error si no hay `AuthProvider`.
- `services/authService.js` compara credenciales contra el array local. `login` es `async`, aunque no realiza E/S asíncrona real. Devuelve solo `{ id, name, email }` y guarda ese perfil público en `localStorage` con clave `relatos-de-papel.user`.
- `data/users.js` contiene un usuario: `user-1`, “Lector de prueba”, `lector@relatos.test`, contraseña de simulación `relatos123`.

### Comportamiento y límites

- La contraseña no se guarda en la sesión ni se devuelve al contexto, pero existe en texto plano en el fixture fuente; esto solo sirve para simulación local.
- La sesión persiste entre recargas mediante `localStorage`; el proveedor la lee al inicializarse.
- Credenciales incorrectas producen `Error('Correo o contraseña incorrectos.')`; el formulario lo presenta como alerta.
- El formulario utiliza validación HTML básica (`required`, `type=email`) y los componentes `Input` y `Button`.
- `ProtectedRoute` comprueba el booleano de `useAuth`. Si no hay sesión, serializa el objeto de ubicación a `state.from`; no exige rol ni tiene estado de carga.
- Si la clave de sesión contiene JSON válido que no representa un usuario, `getCurrentUser()` lo acepta sin validación. Un JSON inválido se captura y devuelve `null`, pero no se elimina la clave corrupta.
- `LoginPage` al detectar que ya hay sesión no redirige: enseña “Ya has iniciado sesión”. No hay logout que guarde/recupere la página previa ni protección de `/login` como ruta guest-only.
- No se ha comprobado el flujo con interacción real ni hay tests unitarios/integración.

## 6. Carrito

### API observada

`CartContext.js` exporta el contexto. `CartContext.jsx` inicializa `items` desde la clave `relatos-de-papel.cart`, publica:

- `addToCart(book)`: agrega `{ book, quantity: 1 }` o incrementa una línea con el mismo `book.id`.
- `removeFromCart(bookId)`: filtra la línea por `item.book.id`.
- `updateQuantity(bookId, quantity)`: aplica `Math.floor(Number(quantity))`; cero/negativo elimina la línea, y positivo actualiza.
- `clearCart()`: reemplaza la lista por `[]`.
- `totalItems`: suma `quantity` de todas las líneas.
- `totalPrice`: suma `item.book.price * item.quantity`.

`useCart()` entrega el contexto o lanza si falta el proveedor. El proveedor envuelve a todo el router. Las escrituras actualizan estado React y `localStorage`; lectura corrupta de JSON vuelve a `[]`. No hay validación de shape/tipo o precio, límites máximos, formato monetario, sincronización entre pestañas ni recuperación si `localStorage` no está disponible. Si los datos guardados tienen una estructura JSON válida pero incorrecta, los cálculos pueden fallar.

### Integración actual

- `Navbar` consume `totalItems` y lo muestra como `Carrito (n)`; el enlace `/checkout` sigue siendo visible sin autenticación, pero el destino redirige al login.
- `CatalogPage` y `BookPage` llaman `addToCart`.
- `CheckoutPage` muestra líneas, permite cambiar cantidad, eliminar o vaciar, y muestra total.
- No existe `CartItem`/`CartSummary` compartido (directorio `components/cart/` vacío), checkout no cobra ni crea pedidos y el pedido no recibe las líneas del carrito.
- Lógica presente y compilada; no está probada por tests ni validada en navegador. Por tanto, la persistencia/aritmética están implementadas en código, pero no se deben considerar verificadas funcionalmente.

## 7. Componentes y layout

| Componente   | Props y responsabilidad                                                                                                  | Uso actual                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `Button`     | `children`, `variant='primary'`, `className`, y props nativas restantes; produce `<button>`.                             | `LoginPage`. El estilo `button--*` puede no tener reglas específicas para variantes. |
| `Input`      | `label`, `id`, `className`, props nativas; envuelve un input en label.                                                   | Campos de login.                                                                     |
| `Modal`      | `open`, `title`, `onClose`, `children`; devuelve `null` cerrado y un diálogo abierto, cierra al pulsar el fondo o botón. | No se usa actualmente. Sin gestión de foco, Escape ni portal.                        |
| `Loader`     | `label='Cargando…'`; muestra indicador con `role=status`.                                                                | No se usa actualmente.                                                               |
| `Navbar`     | Sin props; obtiene sesión con `useAuth`, contador con `useCart`; incluye catálogo, carrito y login o perfil/logout.      | `MainLayout`.                                                                        |
| `Footer`     | Sin props; pie informativo estático.                                                                                     | `MainLayout`.                                                                        |
| `MainLayout` | Sin props; renderiza Navbar, `<Outlet />` dentro de main y Footer.                                                       | Ruta padre de `AppRouter`, por tanto todas las rutas declaradas.                     |

`components/books`, `components/cart` y `components/orders` no tienen componentes que enumerar. `App.css` contiene estilos antiguos del starter pero ya no está importado desde `App.jsx` ni `main.jsx`.

## 8. Modelos y datos

Los modelos son convenciones JavaScript documentadas, no clases ni esquemas validados.

### Book

```js
{
  (id, title, author, description, price, cover, category);
}
```

Hay dos registros en `data/books.js`: “La casa de los días” (18.50 €, Narrativa) y “Mapas de invierno” (21 €, Ficción). `cover` está vacío en ambos; no hay ISBN, stock, formato, editorial, fecha ni moneda estructurada.

### User

```js
{
  (id, name, email, password);
}
```

Existe una sola cuenta simulada. La contraseña está solo en el fixture para validar el login; los valores públicos de sesión son `{ id, name, email }`. No hay registro, recuperación, roles ni perfil editable.

### Order

```js
{
  (id, date, items, total, status);
}
```

Hay una orden en `data/orders.js`: `order-1`, fecha `2026-12-01`, un elemento (`bookId`, `title`, `quantity`, `price`), total 18.5 y estado `Entregado`. No tiene `userId`, dirección, pagos ni referencia a objeto `Book`. `ProfilePage` la presenta sin relacionarla con la sesión.

La línea de carrito, en cambio, es `{ book, quantity }`. Esta diferencia entre línea de pedido y línea de carrito es intencional en el código actual, pero debe definirse como contrato antes de conectar checkout e historial.

## 9. Estilos, diseño e integración visual

- `src/index.css` importa `variables.css`, `global.css`, `components.css`, `responsive.css`.
- `variables.css` define fuente del sistema/Inter, fondo `#faf8f4`, tinta `#24211f`, texto secundario `#716b65`, acento `#8d3f32`, borde `#e5dfd7` y ancho máximo `1180px`.
- `global.css` establece box sizing, resets pequeños, ancho `.page-shell`, `.page-content` y padding de `.placeholder`.
- `components.css` tiene estilos sencillos para header/footer, navegación, `.button`, `.input`, `.modal` y `.loader`.
- `responsive.css` aplica un único breakpoint en 600 px para apilar cabecera y permitir wrap de navegación. No hay rejillas de catálogo ni ajustes detallados para formularios/componentes.
- `App.css` es código del starter con selectores de demo. Está presente pero sin importar, por tanto no participa en el render actual.

### Google Stitch

Hay referencias visuales incorporadas localmente: 12 archivos `code.html` en `design/stitch-code/` y `relatos_de_papel_sistema_de_dise_o.md`. La inspección confirma que existen; no se compararon una por una ni se han convertido/integrado como componentes React. El CSS actual implementa una base neutral y no refleja de forma demostrable toda la paleta/estructura del documento Stitch. La carpeta de diseño no está pendiente de crear: está pendiente su análisis, selección y traducción a la app. `lucide-react` está instalado, pero no se usa en los componentes revisados.

## 10. Estado individual de páginas

| Página         | Qué muestra/funciona ahora                                                                                                 | Dependencias                                                | Pendiente / estado                                                                                                                                   |
| -------------- | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LandingPage`  | Texto de bienvenida y enlace a catálogo.                                                                                   | `Link`.                                                     | Sin contenido de catálogo, búsqueda ni diseño final. Provisional.                                                                                    |
| `LoginPage`    | Formulario email/password; llama login, presenta error y vuelve a la ruta previa o perfil. Muestra credenciales de prueba. | `Button`, `Input`, `useAuth`, `useLocation`, `useNavigate`. | Sin registro, recuperación, estados de carga ni diseño final; sesión ya activa solo muestra texto. Provisional, flujo básico implementado en código. |
| `CatalogPage`     | Renderiza todos los libros del array fixture; enlaza detalle y puede añadir al carrito.                                    | `books.js`, `Link`, `useCart`.                              | Sin búsqueda por título, filtro, orden, tarjeta reusable, imagen ni estado vacío real. Provisional.                                                  |
| `BookPage`     | Encuentra por `id`; enseña categoría, título, autor, descripción y precio, o mensaje de no encontrado; permite añadir.     | `useParams`, `books.js`, `useCart`, `Link`.                 | No utiliza `bookService`, no presenta cover, stock o detalles ampliados. Provisional.                                                                |
| `CheckoutPage` | Lista líneas, cambia cantidad, elimina, vacía y muestra total. Si está vacío, ofrece enlace al catálogo.                   | `useCart`, `Link`.                                          | Protegida por guard; no hay dirección, envío, pago, confirmación ni alta de pedido. Provisional.                                                     |
| `ProfilePage`  | Nombre/correo de sesión y lista fija de pedidos de ejemplo.                                                                | `useAuth`, `orders.js`.                                     | No filtra pedidos por usuario, no edita perfil ni presenta detalle paginado. Provisional.                                                            |
| `NotFoundPage` | Mensaje de ruta inexistente y enlace inicio.                                                                               | `Link`.                                                     | Manejo mínimo; sin ilustración/diseño final. Es fallback funcional mínimo.                                                                           |

## 11. Comprobaciones y calidad

Ejecutado en el estado inspeccionado:

```text
npm.cmd run build  -> exit code 0; Vite 8.4.3 transformó 47 módulos y generó dist.
npm.cmd run lint   -> exit code 0; ESLint sin errores ni warnings reportados.
```

Se usó `npm.cmd` porque PowerShell bloquea `npm.ps1` por la política local de ejecución. La compilación demuestra que las importaciones JSX/CSS resuelven y lint que no hay infracciones detectadas por la configuración actual. No se ejecutó el servidor ni pruebas e2e; la build no demuestra que las interacciones o redirecciones se comporten correctamente en navegador. No hay script `test` en `package.json`.

## 12. Preparación para trabajo en paralelo

El reparto es viable en ramas separadas si se evita compartir edición simultánea. `DEVELOPMENT.md` asigna a cada integrante archivos; la tabla siguiente concreta los riesgos observados y trata los contextos/contratos como compartidos.

| Integrante                          | Módulo asignado                       | Archivos que puede modificar                                                                                                 | Compartidos que debe evitar cambiar sin coordinación                                            | Dependencias                                                        | Posibles conflictos                                                                                                           | Contratos que debe respetar                                                                                               |
| ----------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 1. Autenticación y estructura común | Login, sesión, navegación/layout      | `AuthContext.jsx`, `authService.js`, `LoginPage.jsx`, `components/layout/*`; puede proponer cambios en `routes/*`, `App.jsx` | `AuthContext.js`, `useAuth.js`, `ProtectedRoute.jsx`, `AppRouter.jsx`, `App.jsx`, common/styles | AuthContext, hooks; router; Navbar usa `isAuthenticated` y `logout` | Puede solaparse con integración de rutas y layout; `AppRouter` debe aprobar cada nueva ruta                                   | Mantener API `{user,isAuthenticated,login,logout}`; no exponer password en sesión; preservar `state.from` al login        |
| 2. Catálogo                         | Búsqueda, listado, detalle y tarjetas | `data/books.js`, `services/bookService.js`, `components/books/*`, `CatalogPage.jsx`, `BookPage.jsx`                             | Campos/modelo de Book; `useCart.js`, `CartContext.jsx`, common/styles globales                  | Datos Book; `bookService`; `useCart().addToCart(book)`              | Puede tocar páginas que cambien otros; fixture compartido con pedidos/carrito; no crear segundo formato Book                  | Book con `id,title,author,description,price,cover,category`; pasar objeto Book completo a `addToCart`                     |
| 3. Carrito y compra                 | Líneas de carrito y checkout          | `CartContext.jsx`, `components/cart/*`, `CheckoutPage.jsx`; estilos propios si crea archivo encapsulado                      | `CartContext.js`, `useCart.js`, `App.jsx`, Book/Order, CheckoutPage compartida en integración   | Book; Auth guard; posible contrato Order y perfil                   | Perfil depende del formato de pedido; catálogo usa addToCart; trabajo sobre CheckoutPage con integrante 1/2 no debe solaparse | Mantener API actual del carrito; línea `{book,quantity}`; acordar formato de conversión a Order antes de confirmar compra |
| 4. Perfil e historial               | Perfil e historial de pedidos         | `data/orders.js`, `components/orders/*`, `ProfilePage.jsx`; estilos propios                                                  | Auth user, campos Order, CheckoutPage, modelos globales y estilos base                          | `useAuth().user`; fixture/servicio de pedidos futuro                | Si checkout crea órdenes simultáneamente hay que acordar fuente de verdad y persistencia; ProfilePage puede compartir cambios | `Order {id,date,items,total,status}`; acordar `userId` y forma de `items`; no duplicar auth                               |

### Evaluación de coordinación

El catálogo y los pedidos pueden avanzar con bajo acoplamiento si respetan los objetos existentes. Carrito y perfil necesitan una decisión conjunta sobre dónde se crean/persisten pedidos y cómo se relacionan con el usuario. La autenticación/layout es dueña natural de guard y navegación; cualquier cambio a `AppRouter` se integra con solicitud/revisión, no simultáneamente. Crear componentes dentro de carpetas vacías no causa conflicto si se asigna ownership de cada página.

## 13. Tareas pendientes y recomendaciones priorizadas

### Antes o al iniciar el reparto

1. **Acordar contratos de integración:** `Book`, línea de carrito, línea de pedido y campos del usuario público. En particular, definir si Order incluirá `userId` y qué datos de cada libro conservará.
2. **Asignar ownership exclusivo por archivo:** las páginas son puntos calientes. No hacer que dos personas editen `CatalogPage`, `CheckoutPage`, `ProfilePage`, `AppRouter` o los estilos compartidos a la vez.
3. **Aclarar rutas de compra:** hoy `/checkout` combina carrito y checkout y está protegida, aunque Navbar ofrece el enlace a visitantes. Decidir si una ruta `/cart` pública debe existir o si el login antes del checkout es el comportamiento deseado.
4. **Confirmar fuente de diseño:** seleccionar las pantallas Stitch de referencia y tokens que se aplicarán antes de que cada módulo cree estilos divergentes.

### Decisiones técnicas pendientes

- Si `localStorage` seguirá siendo solo persistencia de prototipo y cómo tratar errores de acceso/JSON inválido.
- Si los servicios mantendrán API asíncrona simulada o se conectarán a un backend después.
- Estructura canónica y relación usuario-pedido, estados de pedido, moneda/redondeo y reglas de cantidades.
- Convenio de estilos por componente/módulo, accesibilidad de Modal y estados de carga/error.
- Estrategia de pruebas (actualmente no existe infraestructura de tests).

### Funcionalidades pendientes

- Búsqueda de libros por título y tarjetas/elementos reutilizables.
- Detalle de libro completo y uso del campo `cover`.
- Proceso de checkout/pago/confirmación y creación de pedidos.
- Historial asociado al usuario y gestión de perfil.
- Registro, recuperación de contraseña y validación de formularios si entran en alcance.
- Integración visual de Stitch, responsive por página, estados vacíos/cargando/error y revisión de accesibilidad.
- Pruebas de rutas protegidas, retorno después de login, sesión, carrito y suma de precios.

### Recomendaciones para ramas

- Crear una rama por módulo y PR pequeño; incorporar primero cualquier cambio de contrato acordado.
- Mantener cambios de datos/esquema en una PR coordinada y actualizar todos los consumidores en la misma integración.
- Compartir fixtures existentes en vez de copiar modelos o datos dentro de páginas.
- Evitar tocar CSS global; añadir clases/hojas del módulo y pedir cambios de tokens mediante una integración coordinada.
- Integrar con frecuencia y validar `npm.cmd run build` y `npm.cmd run lint` antes de abrir/actualizar PR.
- Añadir tests de comportamiento antes de considerar verificados los flujos críticos, si el equipo incorpora la herramienta de pruebas.
