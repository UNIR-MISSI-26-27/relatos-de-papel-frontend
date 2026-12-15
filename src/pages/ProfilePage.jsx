import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { orderService } from "../services/orderService.js";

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
      <p>{user?.name}</p>
      <p>{user?.email}</p>
      <h2>Pedidos recientes</h2>
      <ul>
        {recentOrders.map((order) => (
          <li key={order.id}>
            {order.date} · {order.total.toFixed(2)} € · {order.status}
          </li>
        ))}
      </ul>
    </section>
  );
}
