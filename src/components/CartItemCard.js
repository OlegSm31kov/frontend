import React from "react";
import { Link } from "react-router-dom";

const CartItemCard = ({ item, loading = false, onIncrease, onDecrease, onRemove }) => {
  // Приведение к единому виду: если product вложен, используем его,
  // иначе собираем продукт из плоской структуры
  const product = item?.product ?? {
    id: item?.productId,
    artistName: item?.artistName ?? "",
    releaseTitle: item?.releaseTitle ?? "",
    format: item?.format ?? "",
    price: Number(item?.price ?? 0),
    coverUrl: item?.coverUrl ?? null,
    stock: Number(item?.stock ?? Infinity)
  };

  if (!product || !product.id) return null;

  const qty = Number(item?.quantity ?? 0);
  const stock = Number(product.stock ?? Infinity);
  const isMax = qty >= stock;
  const disabled = Boolean(loading);

  return (
    <div className="d-flex align-items-center border rounded p-3 mb-3">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.coverUrl || "/placeholder.png"}
          alt={product.releaseTitle || product.artistName}
          style={{ width: 100, height: 100, objectFit: "cover" }}
          className="me-3 rounded"
        />
      </Link>

      <div className="flex-grow-1">
        <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
          <h5 className="mb-1">{product.artistName} — {product.releaseTitle}</h5>
        </Link>
        <p className="text-muted mb-1">{product.format}</p>
      </div>

      <div className="d-flex align-items-center ms-3">
        <div className="me-3 text-end">
          <div className="fw-bold fs-5">{Number(product.price ?? 0).toLocaleString()} ₽</div>
        </div>

        <div className="d-flex align-items-center me-3">
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={onDecrease}
            disabled={disabled || qty <= 1}
            aria-label="decrease"
          >
            –
          </button>

          <span className="mx-2">{qty}</span>

          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={onIncrease}
            disabled={disabled || isMax}
            aria-label="increase"
            title={isMax ? "Достигнут максимальный остаток на складе" : ""}
          >
            +
          </button>
        </div>

        <button
          className="btn btn-link text-danger btn-sm"
          onClick={onRemove}
          disabled={disabled}
        >
          Удалить
        </button>
      </div>
    </div>
  );
};

export default CartItemCard;
