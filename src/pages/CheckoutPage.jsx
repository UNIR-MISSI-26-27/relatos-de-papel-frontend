import { Check, Copy, CreditCard, MapPin } from "lucide-react"; // DEMO_CUPON: retirar solo Copy.
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import { orderService } from "../services/orderService.js";
import { useEffect, useRef, useState } from "react";
import { Alert, Button, Input, Modal } from "../components/common/index.js";
import CartItem from "../components/cart/CartItem.jsx";

const DEMO_COUPON_CODE = "PAPEL10";

const DELIVERY_FIELDS = [
  {
    name: "name",
    label: "Nombre y apellidos",
    placeholder: "Nombre completo",
    maxLength: 100,
  },
  {
    name: "address",
    label: "Dirección de envío",
    placeholder: "Calle, número y piso",
    maxLength: 180,
  },
  {
    name: "postalCode",
    label: "Código postal",
    placeholder: "Ej.: 28001",
    inputMode: "numeric",
    maxLength: 5,
  },
  {
    name: "city",
    label: "Ciudad",
    placeholder: "Localidad",
    maxLength: 100,
  },
];

const currency = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

export default function CheckoutPage() {
  const {
    items,
    totalItems,
    totalPrice,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { user } = useAuth();
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState(null);
  const [purchaseResult, setPurchaseResult] = useState(null);
  const payButtonRef = useRef(null);
  const [step, setStep] = useState("cart");
  const [delivery, setDelivery] = useState({});
  const [deliveryErrors, setDeliveryErrors] = useState({});
  const headingRef = useRef(null);
  const previousHeadingStep = useRef(step);

  useEffect(() => {
    if (previousHeadingStep.current === step) return;
    previousHeadingStep.current = step;
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step]);
  const isCart = step === "cart";
  const isDelivery = step === "delivery";
  const title = isCart
    ? "Proceso de compra"
    : isDelivery
      ? "Datos de entrega"
      : "Pago";
  const previousStep = isDelivery ? "cart" : "delivery";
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

  function handleDeliveryChange(name, value) {
    const nextValue =
      name === "postalCode" ? value.replace(/[^0-9]/g, "").slice(0, 5) : value;
    setDelivery((current) => ({ ...current, [name]: nextValue }));
    setDeliveryErrors((current) =>
      current[name] ? { ...current, [name]: "" } : current,
    );
  }

  function handleDeliverySubmit(event) {
    event.preventDefault();
    const errors = {};
    for (const { name } of DELIVERY_FIELDS) {
      const value = delivery[name]?.trim() ?? "";
      if (name === "postalCode") {
        if (!/^[0-9]{5}$/.test(value)) {
          errors[name] = "Introduce un código postal de 5 dígitos.";
        }
      } else if (!value) {
        errors[name] = "Rellena este campo.";
      }
    }
    setDeliveryErrors(errors);
    if (Object.keys(errors).length === 0) setStep("payment");
  }

  async function handleConfirmPurchase() {
    if (isSavingOrder || purchaseResult || items.length === 0) return;

    setIsSavingOrder(true);
    setOrderError("");

    try {
      const reference = Array.from(
        crypto.getRandomValues(new Uint8Array(5)),
        (byte) => byte.toString(16).padStart(2, "0"),
      )
        .join("")
        .toUpperCase();

      const order = await orderService.create({
        id: "RP-" + reference,
        userId: user.id,
        date: new Date().toISOString(),
        items: items.map(({ book, format, quantity }) => ({
          bookId: book.id,
          title: book.title,
          price: book.price,
          quantity,
          ...(format ? { format } : {}),
        })),
        delivery: Object.fromEntries(
          DELIVERY_FIELDS.map(({ name }) => [name, delivery[name].trim()]),
        ),
        discount: discountCents / 100,
        total: totalWithDiscount,
        status: "completed",
      });

      clearCart();
      setPurchaseResult({
        type: "confirmed",
        reference: order.id,
        total: order.total,
      });
    } catch {
      setOrderError(
        "No se pudo guardar el pedido en este navegador. Tu carrito sigue intacto.",
      );
    } finally {
      setIsSavingOrder(false);
    }
  }

  function dismissPaymentResult() {
    setPurchaseResult(null);
    payButtonRef.current?.focus();
  }

  function returnToCart() {
    setPurchaseResult(null);
    setStep("cart");
  }

  function finishPurchase() {
    navigate("/books", { replace: true });
  }

  return (
    <section className="checkout-page">
      {!isCart && (
        <p className="checkout-step-label">
          Paso {isDelivery ? "1" : "2"} de 2
        </p>
      )}
      <h1 ref={headingRef} tabIndex={-1} className="checkout-heading">
        {title}
      </h1>
      {items.length === 0 ? (
        purchaseResult?.type !== "confirmed" && (
          <p>
            Tu carrito est&aacute; vac&iacute;o.{" "}
            <Link to="/books">Explora el cat&aacute;logo.</Link>
          </p>
        )
      ) : (
        <div
          className={["checkout-layout", !isCart && "checkout-layout--steps"]
            .filter(Boolean)
            .join(" ")}
        >
          {isCart ? (
            <ul className="checkout-items" aria-label="Libros del carrito">
              {items.map(({ book, format, quantity }) => (
                <CartItem
                  key={`${book.id}-${format ?? "default"}`}
                  book={book}
                  format={format}
                  quantity={quantity}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                />
              ))}
            </ul>
          ) : isDelivery ? (
            <form
              id="checkout-delivery"
              className="card checkout-step-panel"
              autoComplete="off"
              noValidate
              onSubmit={handleDeliverySubmit}
            >
              <div className="checkout-delivery-fields">
                {DELIVERY_FIELDS.map(({ name, ...field }) => (
                  <Input
                    key={name}
                    name={name}
                    {...field}
                    required
                    value={delivery[name] ?? ""}
                    error={deliveryErrors[name]}
                    onChange={(event) =>
                      handleDeliveryChange(name, event.target.value)
                    }
                  />
                ))}
              </div>
            </form>
          ) : (
            <section className="card checkout-step-panel checkout-payment">
              <h2>Método de pago</h2>
              <div className="checkout-payment-block">
                <span className="checkout-payment-icon" aria-hidden="true">
                  <CreditCard size={22} />
                </span>
                <div className="checkout-payment-details">
                  <strong>
                    Tarjeta de prueba <span>•••• 4242</span>
                  </strong>
                  <p>
                    Pago simulado. No se realizará ningún cargo. Usa datos de
                    envío ficticios.
                  </p>
                </div>
              </div>
              <div className="checkout-payment-block">
                <span className="checkout-payment-icon" aria-hidden="true">
                  <MapPin size={22} />
                </span>
                <div className="checkout-payment-details">
                  <strong>Envío a</strong>
                  <span>{delivery.name}</span>
                  <span>{delivery.address}</span>
                  <span>
                    {delivery.postalCode} {delivery.city}
                  </span>
                </div>
              </div>
            </section>
          )}
          <aside
            className="card checkout-summary"
            aria-label="Resumen de compra"
          >
            <h2>{isCart ? "Resumen" : "Resumen del pedido"}</h2>
            {!isCart && (
              <p className="checkout-summary-row checkout-summary-count">
                <span>Libros en el pedido</span>
                <strong>{totalItems}</strong>
              </p>
            )}
            <p className="checkout-summary-row">
              <span>Subtotal</span>
              <span>{currency.format(totalPrice)}</span>
            </p>

            {isCart && (
              <div className="checkout-coupon">
                <Input
                  label="Código de descuento"
                  placeholder="Introduce tu código"
                  value={couponCode}
                  onChange={(event) => {
                    setCouponCode(event.target.value);
                    setCouponStatus(null);
                  }}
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
            )}

            {couponStatus === "valid" && (
              <p className="checkout-summary-row">
                <span>Descuento (10 %)</span>
                <span>&minus;{currency.format(discountCents / 100)}</span>
              </p>
            )}
            <p className="checkout-summary-row checkout-summary-total">
              <strong>Total</strong>
              <strong>{currency.format(totalWithDiscount)}</strong>
            </p>
            {isCart ? (
              <Button onClick={() => setStep("delivery")}>
                Continuar a entrega
              </Button>
            ) : (
              <div className="checkout-step-actions">
                {isDelivery ? (
                  <Button fullWidth type="submit" form="checkout-delivery">
                    Continuar al pago
                  </Button>
                ) : (
                  <Button
                    ref={payButtonRef}
                    fullWidth
                    loading={isSavingOrder}
                    onClick={handleConfirmPurchase}
                  >
                    Confirmar y pagar
                  </Button>
                )}
                <Button
                  fullWidth
                  variant="secondary"
                  onClick={() => setStep(previousStep)}
                >
                  {isDelivery ? "Volver al carrito" : "Volver a entrega"}
                </Button>
                {!isDelivery && orderError && (
                  <Alert variant="error">{orderError}</Alert>
                )}
                {!isDelivery && (
                  <div className="checkout-payment-options">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setPurchaseResult({ type: "rejected" })}
                    >
                      Simular pago rechazado
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setPurchaseResult({ type: "cancelled" })}
                    >
                      Cancelar compra
                    </Button>
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      )}

      <Modal
        open={purchaseResult?.type === "confirmed"}
        className="purchase-confirmation"
        title={
          <>
            <span className="purchase-confirmation__icon" aria-hidden="true">
              <Check size={30} strokeWidth={2.5} />
            </span>
            Pedido confirmado
          </>
        }
        onClose={finishPurchase}
        footer={
          <Button autoFocus fullWidth onClick={finishPurchase}>
            Volver al catálogo
          </Button>
        }
      >
        <dl className="purchase-confirmation__summary">
          <div>
            <dt>N.º de pedido</dt>
            <dd>{purchaseResult?.reference}</dd>
          </div>
          <div>
            <dt>Total</dt>
            <dd>
              {purchaseResult ? currency.format(purchaseResult.total) : null}
            </dd>
          </div>
        </dl>
        <p className="purchase-confirmation__message">
          Envío simulado a la dirección indicada.
        </p>
      </Modal>

      <Modal
        open={
          purchaseResult?.type === "rejected" ||
          purchaseResult?.type === "cancelled"
        }
        title={
          purchaseResult?.type === "rejected"
            ? "No se ha podido cobrar"
            : "Compra cancelada"
        }
        className="checkout-payment-result"
        onClose={
          purchaseResult?.type === "rejected"
            ? dismissPaymentResult
            : returnToCart
        }
        footer={
          purchaseResult?.type === "rejected" ? (
            <>
              <Button autoFocus onClick={dismissPaymentResult}>
                Reintentar el pago
              </Button>
              <Button variant="secondary" onClick={returnToCart}>
                Volver al carrito
              </Button>
            </>
          ) : (
            <>
              <Button autoFocus onClick={returnToCart}>
                Volver al carrito
              </Button>
              <Button variant="secondary" onClick={() => navigate("/books")}>
                Seguir comprando
              </Button>
            </>
          )
        }
      >
        <p>
          <strong>No se ha realizado ningún cargo.</strong>
        </p>
        <p>
          {purchaseResult?.type === "rejected"
            ? "El pedido no está confirmado. Los libros siguen en tu carrito."
            : "Los libros siguen en tu carrito para cuando quieras volver."}
        </p>
      </Modal>
    </section>
  );
}
