import { useCallback, useMemo, useState } from "react";
import { CartContext } from "./CartContext.js";
import { getMaxQuantity } from "../utils/cartRules.js";

const STORAGE_KEY = "relatos-de-papel.cart";

function resolveFormat(book, format) {
  if (format === "physical" || format === "digital") return format;
  return book?.format?.[0] ?? null;
}

function matchesCartItem(item, bookId, format) {
  if (item.book.id !== bookId) return false;
  if (format === undefined) return true;
  return (item.format ?? null) === (format ?? null);
}

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);
  const updateItems = useCallback((updater) => {
    setItems((current) => {
      const next = updater(current);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);
  const addToCart = useCallback(
    (book, format) => {
      const normalizedFormat = resolveFormat(book, format);
      const maxQuantity = getMaxQuantity(book, normalizedFormat);
      updateItems((current) => {
        const existing = current.find((item) =>
          matchesCartItem(item, book.id, normalizedFormat),
        );
        if (existing) {
          return current.map((item) =>
            matchesCartItem(item, book.id, normalizedFormat)
              ? {
                  ...item,
                  quantity: Math.min(item.quantity + 1, maxQuantity),
                }
              : item,
          );
        }
        // Sin stock: se devuelve el mismo array y React no vuelve a renderizar.
        if (maxQuantity <= 0) return current;
        return [...current, { book, format: normalizedFormat, quantity: 1 }];
      });
    },
    [updateItems],
  );
  const removeFromCart = useCallback(
    (bookId, format) =>
      updateItems((current) =>
        current.filter((item) => !matchesCartItem(item, bookId, format)),
      ),
    [updateItems],
  );
  const updateQuantity = useCallback(
    (bookId, quantity, format) => {
      const normalized = Math.floor(Number(quantity));
      if (normalized <= 0) return removeFromCart(bookId, format);
      updateItems((current) =>
        current.map((item) =>
          matchesCartItem(item, bookId, format)
            ? {
                ...item,
                // Aquí solo llega el id: el stock se lee del libro de cada línea.
                quantity: Math.min(
                  normalized,
                  getMaxQuantity(item.book, item.format),
                ),
              }
            : item,
        ),
      );
    },
    [removeFromCart, updateItems],
  );
  const clearCart = useCallback(() => updateItems(() => []), [updateItems]);
  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: items.reduce(
        (sum, item) => sum + item.book.price * item.quantity,
        0,
      ),
    }),
    [items, addToCart, removeFromCart, updateQuantity, clearCart],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
