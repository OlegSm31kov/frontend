// src/pages/OrdersPage.js
import React, { useEffect, useState } from "react";
import { getOrders } from "../services/Api";
import { useNavigate } from "react-router-dom";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await getOrders();
        setOrders(data);
      } catch (err) {
        console.error("Ошибка загрузки заказов:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <div className="text-center mt-5">Загрузка заказов...</div>;
  }

  if (!orders || orders.length === 0) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "60vh", fontSize: "1.5rem", fontWeight: "bold" }}
      >
        У вас пока нет заказов
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Мои заказы</h2>
      <div className="row">
        {orders.map((order) => (
          <div
            key={order.id}
            className="card mb-3"
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/orders/${order.id}`)}
          >
            {/* Заголовок хэдер на всю ширину */}
            <div className="card-header">
              Заказ {order.id.slice(0, 8)}, от {order.createdAt.slice(0, 10)}
            </div>

            {/* Основной контейнер */}
            <div className="card-body d-flex justify-content-between align-items-center">
              {/* Левая часть */}
              <div>
                <h5
                  className={
                    order.status === "В пути"
                      ? "text-warning"
                      : order.status === "Ждёт выдачи"
                      ? "text-success"
                      : order.status === "Выдан"
                      ? "text-secondary"
                      : order.status === "Отменён"
                      ? "text-danger"
                      : ""
                  }
                >
                  {order.status}
                </h5>
                <p>Товаров: {order.items.length}</p>
                <p>Итого: {order.totalPrice} ₽</p>
              </div>

              {/* Правая часть */}
              <div>
                {order.items[0]?.coverUrl && (
                  <img
                    src={order.items[0].coverUrl}
                    alt={order.items[0].releaseTitle}
                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
