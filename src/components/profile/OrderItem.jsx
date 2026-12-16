import { useState } from "react";
import { BookOpen, CircleCheck, Eye } from "lucide-react";
import { Button, Modal } from "../common/index.js";

const formatDate = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const formatPrice = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

export default function OrderItem({ order }) {
  const [detailOpen, setDetailOpen] = useState(false);
  const number = order.id.replace(/^order-/, "");
  const status = order.status === "completed" ? "Completado" : order.status;
  const quantity = order.items.reduce((count, item) => count + item.quantity, 0);
  const date = formatDate.format(new Date(order.date));

  return (
    <li className="order-card">
      <div className="order-card__meta">
        <h3 className="order-card__status">
          {order.status === "completed" && (
            <CircleCheck size={19} aria-hidden="true" />
          )}
          {status}
        </h3>
        <time dateTime={order.date}>{date}</time>
        <p>Pedido #{number} · {quantity} {quantity === 1 ? "libro" : "libros"}</p>
        <strong>{formatPrice.format(order.total)}</strong>
      </div>

      <ul className="order-card__books" aria-label="Libros del pedido">
        {order.items.map((item) => (
          <li key={item.bookId}>
            <span className="order-card__book-icon" aria-hidden="true">
              <BookOpen size={18} />
            </span>
            <span>{item.title} × {item.quantity}</span>
          </li>
        ))}
      </ul>

      <Button
        className="order-card__detail"
        variant="secondary"
        aria-haspopup="dialog"
        aria-label={`Ver detalle del pedido #${number}`}
        onClick={() => setDetailOpen(true)}
      >
        <Eye size={16} aria-hidden="true" />
        Ver detalle
      </Button>

      <Modal
        open={detailOpen}
        title={`Detalle del pedido #${number}`}
        onClose={() => setDetailOpen(false)}
        footer={
          <Button autoFocus onClick={() => setDetailOpen(false)}>
            Cerrar detalle
          </Button>
        }
      >
        <p className="order-detail__meta">{date} · {status}</p>
        <ul className="order-detail__items" aria-label="Libros del pedido">
          {order.items.map((item) => (
            <li key={item.bookId}>
              <span>{item.title} × {item.quantity}</span>
              <strong>{formatPrice.format(item.price * item.quantity)}</strong>
            </li>
          ))}
        </ul>
        <p className="order-detail__total">
          <span>Total del pedido</span>
          <strong>{formatPrice.format(order.total)}</strong>
        </p>
      </Modal>
    </li>
  );
}
