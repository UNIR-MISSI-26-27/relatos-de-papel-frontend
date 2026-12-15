# Relatos de Papel: guía de desarrollo

La aplicación usa React, JavaScript con JSX, Vite y React Router DOM. Los datos y la autenticación son locales; no existe backend.

## Estructura y responsabilidades

- `components/common`: Button, Input, Modal y Loader reutilizables.
- `components/layout`: Navbar, Footer y MainLayout.
- `components/books`, `components/cart`, `components/orders`: componentes por dominio (directorios disponibles para el desarrollo).
- `contexts` y `hooks`: estado compartido accesible mediante `useAuth()` y `useCart()`.
- `pages`: composición de LandingPage, LoginPage, HomePage, BookPage, CheckoutPage, ProfilePage y NotFoundPage.
- `routes`: tabla de rutas y protección de páginas privadas.
- `services`: acceso a datos de autenticación, libros y pedidos.
- `data`: fixtures pequeños para libros, usuarios y pedidos.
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

La cuenta local de prueba es `lector@relatos.test` / `relatos123`. `login(email, password)` devuelve una promesa; `logout()` limpia la sesión. El carrito usa líneas `{ book, quantity }` y persiste en `localStorage`.

## Modelos compartidos

```js
// Book
{ id, title, author, description, price, cover, category }

// User del fixture local; la sesión pública omite password
{ id, name, email, password }

// Order
{
  id,
  userId,
  date,
  items: [{ bookId, title, price, quantity }],
  total,
  status,
}
```

### Contrato y colaboración en pedidos

El modelo definitivo de pedido usa estos campos:

- `id`: identificador único.
- `userId`: `id` del usuario autenticado que realiza la compra.
- `date`: fecha ISO `YYYY-MM-DD`.
- `items`: líneas con `bookId`, `title`, `price` (precio unitario) y `quantity`.
- `total`: suma de `price * quantity` de las líneas.
- `status`: estado textual; el fixture usa `completed`.

El fixture canónico está en `src/data/orders.js`. No declares otro modelo en páginas o componentes.

**Checkout:** cuando se implemente la confirmación de compra, debe obtener el usuario mediante `useAuth().user`, construir un objeto con el contrato anterior y usar `orderService.create(order)`. Debe guardar `user.id` en `userId`, generar un `id` único y calcular fecha, líneas y total desde el estado del carrito. El proceso de pago no está implementado todavía.

**Perfil:** debe obtener el usuario con `useAuth()` y consultar `orderService.getByUserId(user.id)`. El servicio devuelve pedidos de ese usuario ordenados del más reciente al más antiguo; ProfilePage muestra como máximo los cinco primeros. No filtrar pedidos solo en la vista ni leer directamente el fixture.

Ambos módulos deben usar `src/services/orderService.js`; el fixture corresponde a `src/data/orders.js`. Cambios al contrato requieren coordinación entre checkout, servicio y perfil. La implementación actual del servicio persiste pedidos localmente bajo `relatos-de-papel.orders`; esto es una simulación local, no persistencia remota.

## Rutas

| Ruta         | Página       | Acceso    |
| ------------ | ------------ | --------- |
| `/`          | LandingPage  | Público   |
| `/login`     | LoginPage    | Público   |
| `/books`     | HomePage     | Público   |
| `/books/:id` | BookPage     | Público   |
| `/checkout`  | CheckoutPage | Protegido |
| `/profile`   | ProfilePage  | Protegido |
| `*`          | NotFoundPage | Público   |

Una ruta protegida redirige al login y guarda el destino en `location.state.from`.

## Trabajo en paralelo y archivos compartidos

1. **Autenticación/layout:** `contexts/AuthContext.jsx`, `services/authService.js`, `pages/LoginPage.jsx`, `components/layout/*`.
2. **Catálogo:** `data/books.js`, `services/bookService.js`, `components/books/*`, `pages/HomePage.jsx`, `pages/BookPage.jsx`.
3. **Carrito/checkout:** `contexts/CartContext.jsx`, `components/cart/*`, `pages/CheckoutPage.jsx`, `services/orderService.js` al integrar la creación de pedidos.
4. **Perfil/historial:** `data/orders.js`, `components/orders/*`, `pages/ProfilePage.jsx`, `services/orderService.js` al integrar consultas.

Son compartidos y requieren coordinación: `App.jsx`, `routes/AppRouter.jsx`, contratos de `contexts/` y `hooks/`, modelos y fixtures de `data/`, `services/orderService.js`, `components/common/`, `components/layout/` y estilos globales. No editar el mismo archivo en paralelo; integrar los cambios mediante ramas/PRs. Cada responsable puede añadir archivos dentro de su módulo asignado. Cambiar el modelo Order debe revisarse con checkout y perfil juntos.

## Formato y comandos

El proyecto usa Prettier con dos espacios de indentación. La configuración está en `.prettierrc.json`; `.prettierignore` excluye dependencias, build y las referencias originales de Google Stitch.

- `npm run format`: formatea los archivos admitidos.
- `npm run format:check`: comprueba que están formateados.
- `npm run dev`: servidor local.
- `npm run build`: build de producción.
- `npm run lint`: ESLint.
