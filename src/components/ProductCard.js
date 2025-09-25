import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  const isOutOfStock = product.stock === 0;

  return (
    <div
      className="card mb-4"
      style={{
        width: "18rem",
        cursor: "pointer",
        position: "relative",
        opacity: isOutOfStock ? 0.6 : 1,
      }}
      onClick={handleClick}
    >
      <img
        src={product.coverUrl || "placeholder.png"}
        className="card-img-top"
        alt={product.releaseTitle}
      />

      {isOutOfStock && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(128, 128, 128, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
            fontWeight: "bold",
            fontSize: "1.2rem",
          }}
        >
          Нет в наличии
        </div>
      )}

      <div className="card-body">
        <h5
          className="card-title"
          style={{ color: isOutOfStock ? "#6c757d" : "inherit" }}
        >
          {product.artistName} - {product.releaseTitle}
        </h5>
        <p
          className="card-text mb-2 text-muted"
          style={{ color: isOutOfStock ? "#6c757d" : "inherit" }}
        >
          {product.format}
        </p>
        <h4
          className="card-text"
          style={{ color: isOutOfStock ? "#6c757d" : "inherit" }}
        >
          {product.price} ₽
        </h4>
      </div>
      {!isOutOfStock && (
        <div className="card-footer text-muted">
          В наличии: {product.stock} шт.
        </div>
      )}
      
    </div>
  );
};

export default ProductCard;
