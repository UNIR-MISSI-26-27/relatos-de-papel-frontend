import { useState } from "react";
import { BookOpen, CircleCheck, CircleX, Eye, Truck } from "lucide-react";
import { Button, Modal } from "../common/index.js";
import { books } from "../../data/books.js";

const coversByBookId = new Map(books.map((book) => [book.id, book.cover]));

function OrderBookThumb({ bookId, title }) {
  const cover = coversByBookId.get(bookId);
  const [imageUnavailable, setImageUnavailable] = useState(!cover);

  return (
    <span className="order-card__book-icon">
      {imageUnavailable ? (
        <BookOpen size={18} aria-hidden="true" />
      ) : (
        <img
          src={cover}
          alt={`Portada de ${title}`}
          loading="lazy"
          onError={() => setImageUnavailable(true)}
        />
      )}
    </span>
  );
}

const formatDate = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const formatPrice = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

const FORMAT_LABELS = {
  physical: "Físico",
  digital: "Digital",
};

function formatOrderItemLabel(item) {
  const formatLabel = FORMAT_LABELS[item.format];
  return formatLabel
    ? `${item.title} (${formatLabel}) × ${item.quantity}`
    : `${item.title} × ${item.quantity}`;
}

export default function OrderItem({ order }) {
  const [detailOpen, setDetailOpen] = useState(false);
  const number = order.id.replace(/^order-/, "");
  const isCancelled = order.status === "cancelled";
  const statusLabels = {
    completed: "Completado",
    cancelled: "Cancelado",
    "out-for-delivery": "En reparto",
  };
  const status = statusLabels[order.status] ?? order.status;
  const quantity = order.items.reduce(
    (count, item) => count + item.quantity,
    0,
  );
  const date = formatDate.format(new Date(order.date));
  const { delivery } = order;

  return (
    <li className="order-card">
      <div className="order-card__meta">
        <h3 className="order-card__status">
          {order.status === "completed" && (
            <CircleCheck size={19} aria-hidden="true" />
          )}
          {isCancelled && (
            <CircleX
              className="order-card__cancelled-icon"
              size={19}
              aria-hidden="true"
            />
          )}
          {order.status === "out-for-delivery" && (
            <Truck
              className="order-card__delivery-icon"
              size={19}
              aria-hidden="true"
            />
          )}
          {status}
        </h3>
        <time dateTime={order.date}>{date}</time>
        <p>
          Pedido #{number} · {quantity} {quantity === 1 ? "libro" : "libros"}
        </p>
        <strong>{formatPrice.format(order.total)}</strong>
      </div>

      <ul className="order-card__books" aria-label="Libros del pedido">
        {order.items.map((item) => (
          <li key={`${item.bookId}-${item.format ?? "default"}`}>
            <OrderBookThumb bookId={item.bookId} title={item.title} />
            <span>{formatOrderItemLabel(item)}</span>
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
        <p className="order-detail__meta">
          {date} · {status}
        </p>
        <ul className="order-detail__items" aria-label="Libros del pedido">
          {order.items.map((item) => (
            <li key={`${item.bookId}-${item.format ?? "default"}`}>
              <span>{formatOrderItemLabel(item)}</span>
              <strong>{formatPrice.format(item.price * item.quantity)}</strong>
            </li>
          ))}
        </ul>
        {order.discount > 0 && (
          <p className="order-detail__discount">
            <span>Descuento</span>
            <strong>{formatPrice.format(-order.discount)}</strong>
          </p>
        )}
        <p className="order-detail__total">
          <span>Total del pedido</span>
          <strong>{formatPrice.format(order.total)}</strong>
        </p>
        {isCancelled && (
          <p className="order-detail__meta">No se realizó ningún cargo.</p>
        )}
        <section className="order-detail__delivery">
          <h3>Dirección de envío</h3>
          {delivery ? (
            <p>
              {delivery.name}
              <br />
              {delivery.address}
              <br />
              {delivery.postalCode} {delivery.city}
            </p>
          ) : (
            <p>No hay dirección guardada para este pedido.</p>
          )}
        </section>
      </Modal>
    </li>
  );
}
