import { useEffect, useState } from "react";
import { getOrderById } from "../services/Api";
import { useParams, Link } from "react-router-dom";

export default function OrderDetailsPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const data = await getOrderById(orderId);
        setOrder(data);
      } catch (err) {
        console.error("Ошибка загрузки заказа", err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [orderId]);

  if (loading) return <p>Загрузка...</p>;
  if (!order) return <p>Заказ не найден.</p>;

  return (
    <div className="container py-4">
      <Link to="/orders" className="text-reset">Назад к заказам</Link>
      <h2>Заказ №{order.id.slice(0, 8)}</h2>
      <p>Оформлен: {new Date(order.createdAt).toLocaleString()}</p>
      <p className={
                    order.status === "В пути"
                      ? "text-warning"
                      : order.status === "Ждёт выдачи"
                      ? "text-success"
                      : order.status === "Выдан"
                      ? "text-secondary"
                      : order.status === "Отменён"
                      ? "text-danger"
                      : ""
                  }>
          {order.status}
      </p>
      <p>Адрес доставки: {order.shippingAddress}</p>
      <p>{order.comment || ""}</p>
      <h4 className="mt-4">Товары</h4>
      <ul className="list-group">
        {order.items.map((item) => (
          <li key={item.productId} className="list-group-item d-flex align-items-center">
            <img src={item.coverUrl} alt={item.releaseTitle} width="50" className="me-3" />
            <div>
              <strong>{item.artistName} — {item.releaseTitle}</strong> ({item.format}) <br />
              Цена: {item.unitPrice} ₽ × {item.quantity}
            </div>
          </li>
        ))}
      </ul>
      <h5 className="mt-3">Итого: {order.totalPrice} ₽</h5>
    </div>
  );
}
