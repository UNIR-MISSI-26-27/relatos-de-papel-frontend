import { Check, Copy } from "lucide-react"; // DEMO_CUPON: retirar solo Copy.
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { useState } from "react";
import { Button, Input, Modal } from "../components/common/index.js";
import CartItem from "../components/cart/CartItem.jsx";

const DEMO_COUPON_CODE = "PAPEL10";

export default function CheckoutPage() {
  const { items, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState(null);
  const [purchaseConfirmed, setPurchaseConfirmed] = useState(false);
  const navigate = useNavigate();

  const subtotalCents = Math.round(totalPrice * 100);
  const discountCents =
    couponStatus === "valid" ? Math.round(subtotalCents * 0.1) : 0;
  const totalWithDiscount = (subtotalCents - discountCents) / 100;

  // INICIO DEMO_CUPON: acción del botón de copia.
  function handleCopyCoupon() {
    navigator.clipboard?.writeText(DEMO_COUPON_CODE).catch((error) => {
      console.warn("No se pudo copiar el código de prueba.", error);
    });
  }
  // FIN DEMO_CUPON

  function handleApplyCoupon() {
    const code = couponCode.trim().toUpperCase();
    setCouponStatus(code === DEMO_COUPON_CODE ? "valid" : "invalid");
  }

  function handleConfirmPurchase() {
    setPurchaseConfirmed(true);
  }

  function finishPurchase() {
    clearCart();
    navigate("/books", { replace: true });
  }

  return (
    <section className="checkout-page">
      <h1>Proceso de compra</h1>
      {items.length === 0 ? (
        <p>
          Tu carrito est&aacute; vac&iacute;o.{" "}
          <Link to="/books">Explora el cat&aacute;logo.</Link>
        </p>
      ) : (
        <div className="checkout-layout">
          <ul className="checkout-items" aria-label="Libros del carrito">
            {items.map(({ book, quantity }) => (
              <CartItem
                key={book.id}
                book={book}
                quantity={quantity}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            ))}
          </ul>
          <aside
            className="card checkout-summary"
            aria-label="Resumen de compra"
          >
            <h2>Resumen</h2>
            <p className="checkout-summary-row">
              <span>Subtotal</span>
              <span>{totalPrice.toFixed(2)} €</span>
            </p>

            <div className="checkout-coupon">
              <Input
                label="Código de descuento"
                placeholder="Introduce tu código"
                value={couponCode}
                onChange={(event) => setCouponCode(event.target.value)}
                error={couponStatus === "invalid" ? "Código no válido." : ""}
                hint={couponStatus === "valid" ? "Código válido." : ""}
              />
              <Button variant="secondary" onClick={handleApplyCoupon}>
                Aplicar
              </Button>
              {/* INICIO DEMO_CUPON: aviso y botón de copia. */}
              <div className="checkout-coupon-demo">
                <span>
                  Código de prueba: <code>{DEMO_COUPON_CODE}</code>
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label="Copiar código de descuento de prueba"
                  title="Copiar código"
                  onClick={handleCopyCoupon}
                >
                  <Copy size={16} aria-hidden="true" />
                </Button>
              </div>
              {/* FIN DEMO_CUPON */}
            </div>

            {couponStatus === "valid" && (
              <p className="checkout-summary-row">
                <span>Descuento (10 %)</span>
                <span>&minus;{(discountCents / 100).toFixed(2)} €</span>
              </p>
            )}
            <p className="checkout-summary-row checkout-summary-total">
              <strong>Total</strong>
              <strong>{totalWithDiscount.toFixed(2)} €</strong>
            </p>
            <Button onClick={handleConfirmPurchase}>Confirmar compra</Button>
          </aside>
        </div>
      )}

      <Modal
        open={purchaseConfirmed}
        className="purchase-confirmation"
        title={
          <>
            <span className="purchase-confirmation__icon" aria-hidden="true">
              <Check size={30} strokeWidth={2.5} />
            </span>
            Compra confirmada
          </>
        }
        onClose={finishPurchase}
        footer={
          <Button autoFocus fullWidth onClick={finishPurchase}>
            Volver al catálogo
          </Button>
        }
      >
        <p className="purchase-confirmation__message">
          Gracias por comprar en Relatos de Papel.
        </p>
        <dl className="purchase-confirmation__total">
          <dt>Importe total</dt>
          <dd>{totalWithDiscount.toFixed(2).replace(".", ",")} €</dd>
        </dl>
      </Modal>
    </section>
  );
}
