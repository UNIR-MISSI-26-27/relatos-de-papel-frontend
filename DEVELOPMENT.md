# Relatos de Papel: guía de desarrollo

La aplicación usa React, JavaScript con JSX, Vite y React Router DOM. Los datos y la autenticación son locales; no existe backend.

## Estructura y responsabilidades

- `components/common`: Button, Input, Modal, Loader, Alert, Badge y SearchBar reutilizables.
- `components/layout`: Navbar, Footer y MainLayout.
- `components/books`, `components/cart`, `components/orders`: componentes por dominio (directorios disponibles para el desarrollo).
- `contexts` y `hooks`: estado compartido accesible mediante `useAuth()` y `useCart()`.
- `pages`: composición de LandingPage, LoginPage, CatalogPage, BookPage, CheckoutPage, ProfilePage y NotFoundPage.
- `routes`: tabla de rutas y protección de páginas privadas.
- `services`: acceso a datos de autenticación, libros y pedidos.
- `data`: fixtures pequeños para libros, usuarios y pedidos.
- `utils`: reglas de negocio puras (sin React) compartidas entre contextos y componentes, como `cartRules.js`.
- `styles`: variables, estilos globales, componentes y responsive.

Los proveedores de autenticación y carrito ya envuelven todas las rutas desde `App.jsx`. No crees contextos, hooks, layouts o modelos duplicados.

## Hooks disponibles

```jsx
import { useAuth } from "../hooks/useAuth.js";
import { useCart } from "../hooks/useCart.js";

const { user, isAuthenticated, login, logout } = useAuth();
const {
  items,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  totalItems,
  totalPrice,
} = useCart();
```

La cuenta local de prueba es `lector@relatos.test` / `relatos123`. `login(email, password)` devuelve una promesa; `logout()` limpia la sesión. El carrito usa líneas `{ book, format, quantity }` y persiste en `localStorage` bajo `relatos-de-papel.cart`. Una línea se identifica por `book.id` + `format`: el mismo libro en físico y en digital son dos líneas distintas.

Firmas del carrito:

- `addToCart(book, format)`: `format` es `"physical"` o `"digital"`; si no es válido se usa el primero de `book.format`.
- `updateQuantity(bookId, quantity, format)`: una cantidad de 0 o menos elimina la línea.
- `removeFromCart(bookId, format)`: pasa siempre `format`; sin él se eliminan todas las líneas de ese libro.

## Modelos compartidos

```js
// Book
{
  id, title, author, description, price, cover, category,
  ISBN,
  format,        // ["physical", "digital"]: formatos en venta
  stock,         // unidades del formato físico; el digital no tiene stock
  rating, num_reviews, release_date,
}

// User del fixture local; la sesión pública omite password
{ id, name, email, password }

// Order
{
  id,
  userId,
  date,
  items: [{ bookId, title, price, quantity, format }],
  delivery,  // { name, address, postalCode, city }
  discount,  // opcional: importe descontado por cupón
  total,
  status,
}
```

### Contrato y colaboración en pedidos

El modelo definitivo de pedido usa estos campos:

- `id`: identificador único.
- `userId`: `id` del usuario autenticado que realiza la compra.
- `date`: fecha ISO. El fixture usa `YYYY-MM-DD`; el checkout guarda la fecha completa con `toISOString()`. Ambas se ordenan correctamente como texto.
- `items`: líneas con `bookId`, `title`, `price` (precio unitario), `quantity` y `format` del carrito.
- `delivery`: datos de entrega del formulario del checkout.
- `discount`: importe descontado (0 si no hay cupón).
- `total`: suma de `price * quantity` de las líneas menos `discount`.
- `status`: estado textual; el fixture usa `completed`.

El fixture canónico está en `src/data/orders.js`. No declares otro modelo en páginas o componentes.

**Checkout:** al confirmar la compra, `CheckoutPage` obtiene el usuario mediante `useAuth().user`, construye un pedido con el contrato anterior y lo guarda con `orderService.create(order)`. Guarda `user.id` en `userId`, genera un `id` único (`RP-` + referencia aleatoria) y calcula fecha, líneas y total desde el estado del carrito.

**Perfil:** debe obtener el usuario con `useAuth()` y consultar `orderService.getByUserId(user.id)`. El servicio devuelve pedidos de ese usuario ordenados del más reciente al más antiguo; ProfilePage muestra como máximo los cinco primeros. No filtrar pedidos solo en la vista ni leer directamente el fixture.

Ambos módulos deben usar `src/services/orderService.js`; el fixture corresponde a `src/data/orders.js`. Cambios al contrato requieren coordinación entre checkout, servicio y perfil. La implementación actual del servicio persiste pedidos localmente bajo `relatos-de-papel.orders`; esto es una simulación local, no persistencia remota.

## Carrito publico y compra

El carrito se consulta desde el boton de Navbar en el componente compartido `src/components/cart/CartDrawer.jsx`. Navbar muestra el panel en todas las rutas dentro de `MainLayout`, incluidas `/books` y `/books/:id`, y se puede abrir sin autenticacion. El panel permite cambiar cantidades, eliminar lineas, vaciar el carrito y consultar precios e importe total.

`CartDrawer` usa exclusivamente `useCart()` (`CartContext`) para leer `items` y `totalPrice`, y para llamar `updateQuantity`, `removeFromCart` y `clearCart`. El estado y la persistencia siguen siendo responsabilidad de `CartContext`; no anadas un contexto ni almacenamiento alternativo.

Los libros solo se anaden desde la ficha del libro (`BookPage.jsx` → `components/book/BookDetail.jsx`), usando `useCart().addToCart(book, format)` con el formato elegido. `CatalogPage.jsx` muestra el catalogo y enlaza cada libro a su ficha, sin accion para anadir.

El boton "Continuar con la compra" del panel navega a `/checkout`. Esta ruta permanece protegida por `ProtectedRoute`: un visitante se redirige a `/login` y, tras iniciar sesion, `LoginPage` recupera `location.state.from.pathname`. El carrito persiste en `localStorage` durante la navegacion y el login.

`CheckoutPage` tiene tres pasos (carrito, datos de entrega y pago simulado). Al confirmar, crea el pedido con `orderService`, vacia el carrito y muestra la confirmacion; despues redirige a `/books`.

`window.alert` del enunciado sustituido por un modal

### Limite de stock

`src/utils/cartRules.js` define la unica regla de cantidades: `getMaxQuantity(book, format)` devuelve `book.stock` para el formato fisico e `Infinity` para el digital. Se usa en tres sitios; no dupliques la regla:

- `CartContext`: `addToCart` y `updateQuantity` nunca superan el maximo, y no se anade una linea de un libro fisico sin stock. Es la proteccion real del estado.
- `CartItem`: desactiva el boton "+" al llegar al maximo y muestra un aviso de stock.
- `BookDetail`: lee `items` del carrito y, si ya estan todas las unidades, desactiva "Anadir al carrito" y muestra un aviso en lugar del mensaje de exito.

## Componente visual de búsqueda (`SearchBar`)

`src/components/common/SearchBar.jsx` ofrece un campo de búsqueda puramente visual (sin lógica de filtrado ni acceso a datos), preparado para que el módulo de catálogo conecte su propia búsqueda.

**Props disponibles:**

- `value` (`string`, opcional): valor controlado del campo.
- `onChange` (`function`, opcional): manejador de cambio del `<input>`.
- `placeholder` (`string`, opcional): texto de ayuda (por defecto `"Buscar libros por título..."`).
- `ariaLabel` (`string`, opcional): etiqueta accesible (por defecto `"Buscar libros"`).
- `id`, `name`, `disabled`, `className` y resto de props nativas de `<input>`.

**Ejemplo de uso en catálogo:**

```jsx
import { useState } from "react";
import SearchBar from "../components/common/SearchBar.jsx";

const [query, setQuery] = useState("");

<SearchBar
  value={query}
  onChange={(event) => setQuery(event.target.value)}
  placeholder="Buscar libros por título..."
/>;
```

## Rutas

| Ruta         | Página       | Acceso    |
| ------------ | ------------ | --------- |
| `/`          | LandingPage  | Público   |
| `/login`     | LoginPage    | Público   |
| `/books`     | CatalogPage  | Público   |
| `/books/:id` | BookPage     | Público   |
| `/checkout`  | CheckoutPage | Protegido |
| `/profile`   | ProfilePage  | Protegido |
| `*`          | NotFoundPage | Público   |

Una ruta protegida redirige al login y guarda el destino en `location.state.from`.

## Trabajo en paralelo y archivos compartidos

1. **Autenticación/layout:** `contexts/AuthContext.jsx`, `services/authService.js`, `pages/LoginPage.jsx`, `components/layout/*`.
2. **Catálogo:** `data/books.js`, `services/bookService.js`, `components/books/*`, `pages/CatalogPage.jsx`, `pages/BookPage.jsx`.
3. **Carrito/checkout:** `contexts/CartContext.jsx`, `components/cart/*`, `pages/CheckoutPage.jsx`, `utils/cartRules.js`, `services/orderService.js` al integrar la creación de pedidos.
4. **Perfil/historial:** `data/orders.js`, `components/orders/*`, `pages/ProfilePage.jsx`, `services/orderService.js` al integrar consultas.

Son compartidos y requieren coordinación: `App.jsx`, `routes/AppRouter.jsx`, contratos de `contexts/` y `hooks/`, modelos y fixtures de `data/`, `services/orderService.js`, `components/common/`, `components/layout/` y estilos globales. No editar el mismo archivo en paralelo; integrar los cambios mediante ramas/PRs. Cada responsable puede añadir archivos dentro de su módulo asignado. Cambiar el modelo Order debe revisarse con checkout y perfil juntos.

## Formato y comandos

El proyecto usa Prettier con dos espacios de indentación. La configuración está en `.prettierrc.json`; `.prettierignore` excluye dependencias, build y las referencias originales de Google Stitch.

- `npm run format`: formatea los archivos admitidos.
- `npm run format:check`: comprueba que están formateados.
- `npm run dev`: servidor local.
- `npm run build`: build de producción.
- `npm run lint`: ESLint.
