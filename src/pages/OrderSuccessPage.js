import { Link } from "react-router-dom";

const OrderSuccessPage = () => {
  return (
    <div className="container mt-5 text-center">
      <h2>Спасибо за заказ!</h2>
      <p className="mt-3">
        Отследить заказ можно в разделе{" "}
        <Link to="/orders" className="fw-bold">
          Заказы
        </Link>
        .
      </p>
      <Link to="/" className="btn btn-primary mt-4">
        На главную
      </Link>
    </div>
  );
};

export default OrderSuccessPage;
