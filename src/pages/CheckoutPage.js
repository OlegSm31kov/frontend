import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, createOrder } from "../services/Api";

const CheckoutPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recipient, setRecipient] = useState({
    firstName: "",
    lastName: "",
    middleName: "",
    phone: "",
    address: ""
  });
  const [paymentMethod, setPaymentMethod] = useState("card"); // "card" или "sbp"
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart();
        setCartItems(data);
      } catch (err) {
        console.error("Ошибка загрузки корзины:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, []);

  const handleRecipientChange = (e) => {
    setRecipient(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePaymentSelect = (method) => {
    setPaymentMethod(method);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const orderRequest = {
        ShippingAddress: recipient.address,
        Comment: `ФИО: ${recipient.lastName} ${recipient.firstName} ${recipient.middleName}, Тел: ${recipient.phone}`,

        Items: cartItems.map(item => ({
          ProductId: item.productId,
          Quantity: item.quantity
        }))
      };
      await createOrder(orderRequest);
      navigate("/thank-you");
    } catch (err) {
      console.error("Ошибка оформления заказа:", err);
      setError("Не удалось оформить заказ, попробуйте снова.");
    }
  };

  if (loading) return <p>Загрузка корзины...</p>;

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Левая часть: форма */}
        <div className="col-md-8">
          <h3>Данные получателя</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Фамилия</label>
              <input
                type="text"
                name="lastName"
                value={recipient.lastName}
                onChange={handleRecipientChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Имя</label>
              <input
                type="text"
                name="firstName"
                value={recipient.firstName}
                onChange={handleRecipientChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Отчество</label>
              <input
                type="text"
                name="middleName"
                value={recipient.middleName}
                onChange={handleRecipientChange}
                className="form-control"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Номер телефона</label>
              <input
                type="tel"
                name="phone"
                value={recipient.phone}
                onChange={handleRecipientChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Адрес доставки</label>
              <input
                type="text"
                name="address"
                value={recipient.address}
                onChange={handleRecipientChange}
                className="form-control"
                required
              />
            </div>

            <h5>Выберите способ оплаты</h5>
            <div className="d-flex gap-2 mb-3">
              <div
                className={`border text-center d-flex align-items-center justify-content-center ${paymentMethod === "card" ? "border-primary" : ""}`}
                style={{ width: 150, height: 50, cursor: "pointer" }}
                onClick={() => handlePaymentSelect("card")}
              >
                Банковская карта
              </div>
              <div
                className={`border text-center d-flex align-items-center justify-content-center ${paymentMethod === "sbp" ? "border-primary" : ""}`}
                style={{ width: 150, height: 50, cursor: "pointer" }}
                onClick={() => handlePaymentSelect("sbp")}
              >
                СБП
              </div>
            </div>

            <h5>Товары</h5>
            <div className="mb-3 d-flex flex-wrap gap-2">
              {cartItems.map(item => (
                <a key={item.productId} href={`/product/${item.productId}`}>
                  <img
                    src={item.coverUrl}
                    alt={item.releaseTitle}
                    style={{ width: 80, height: 80, objectFit: "cover" }}
                  />
                </a>
              ))}
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

          </form>
        </div>

        <div className="col-md-4">
          <div className="border rounded p-3">
            <h5>Итоги</h5>
            <p>Товаров: {cartItems.reduce((sum, i) => sum + i.quantity, 0)}</p>
            <h4>Итого: {cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0)} ₽</h4>
            <button type="submit" className="btn btn-primary w-100" onClick={handleSubmit}>
              Подтвердить заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
