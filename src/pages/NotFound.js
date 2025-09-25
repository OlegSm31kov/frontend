import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center text-center">
      <img
        src="/images/404.png"
        alt="Страница не найдена"
        className="img-fluid w-100"
        style={{ objectFit: "cover" }}
      />
      <p className="text-muted mt-3">
        Возможно, вы ошиблись адресом или страница была удалена.{" "}
        <Link to="/" className="text-reset fw-bold">
          На главную
        </Link>
        .
      </p>
    </div>
  );
};

export default NotFound;
