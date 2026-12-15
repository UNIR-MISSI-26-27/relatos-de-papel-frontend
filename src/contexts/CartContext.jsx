import { useCallback, useMemo, useState } from "react";
import { CartContext } from "./CartContext.js";

const STORAGE_KEY = "relatos-de-papel.cart";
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
    (book) =>
      updateItems((current) => {
        const existing = current.find((item) => item.book.id === book.id);
        return existing
          ? current.map((item) =>
              item.book.id === book.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            )
          : [...current, { book, quantity: 1 }];
      }),
    [updateItems],
  );
  const removeFromCart = useCallback(
    (bookId) =>
      updateItems((current) =>
        current.filter((item) => item.book.id !== bookId),
      ),
    [updateItems],
  );
  const updateQuantity = useCallback(
    (bookId, quantity) => {
      const normalized = Math.floor(Number(quantity));
      if (normalized <= 0) return removeFromCart(bookId);
      updateItems((current) =>
        current.map((item) =>
          item.book.id === bookId ? { ...item, quantity: normalized } : item,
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
