import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { orderService } from "../services/orderService.js";
import OrderItem from "../components/profile/OrderItem.jsx";
import "../styles/profile.css";

export default function ProfilePage() {
  const { user } = useAuth();
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    let isMounted = true;

    orderService.getByUserId(user.id).then((userOrders) => {
      if (isMounted) {
        setRecentOrders(userOrders.slice(0, 5));
      }
    });

    return () => {
      isMounted = false;
    };
  }, [user.id]);

  return (
    <section className="placeholder">
      <h1>Mi perfil</h1>
      <section className="card profile-account" aria-labelledby="account-title">
        <h2 id="account-title">Datos de la cuenta</h2>
        <dl>
          <div>
            <dt>Nombre</dt>
            <dd>{user.name}</dd>
          </div>
          <div>
            <dt>Correo electrónico</dt>
            <dd>{user.email}</dd>
          </div>
        </dl>
      </section>
      <h2>Pedidos recientes</h2>
      <ul className="order-list">
        {recentOrders.map((order) => (
          <OrderItem key={order.id} order={order} />
        ))}
      </ul>
    </section>
  );
}
