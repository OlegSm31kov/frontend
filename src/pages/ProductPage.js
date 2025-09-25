import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById, getCart, addToCart, updateCartQuantity } from "../services/Api";

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [cartQty, setCartQty] = useState(0); // количество в корзине
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProductAndCart = async () => {
      try {
        const prod = await getProductById(id);
        setProduct(prod);

        const cartItems = await getCart();
        const cartItem = cartItems.find(item => item.productId === prod.id);
        if (cartItem) {
          setCartQty(cartItem.quantity);
        }
      } catch (error) {
        console.error("Ошибка при загрузке продукта или корзины:", error);
      }
    };
    fetchProductAndCart();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    setLoading(true);
    try {
      await addToCart(product.id, 1);
      setCartQty(1);
    } catch (error) {
      console.error("Ошибка при добавлении в корзину:", error);
    }
    setLoading(false);
  };

  const handleIncrease = async () => {
    if (!product || cartQty >= product.stock) return;
    setLoading(true);
    try {
      await updateCartQuantity(product.id, cartQty + 1);
      setCartQty(prev => prev + 1);
    } catch (error) {
      console.error("Ошибка при увеличении количества:", error);
    }
    setLoading(false);
  };

  const handleDecrease = async () => {
    if (!product || cartQty <= 1) return;
    setLoading(true);
    try {
      await updateCartQuantity(product.id, cartQty - 1);
      setCartQty(prev => prev - 1);
    } catch (error) {
      console.error("Ошибка при уменьшении количества:", error);
    }
    setLoading(false);
  };

  if (!product) return <p className="text-center mt-5">Загрузка...</p>;

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Левый блок с фото */}
        <div className="col-md-4">
          <img
            src={product.coverUrl || "/placeholder.png"}
            alt={product.releaseTitle}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        {/* Средний блок с характеристиками */}
        <div className="col-md-5">
          <h2>{product.artistName} – {product.releaseTitle}</h2>
          <ul className="list-unstyled mt-3">
            <li><strong>Формат:</strong> {product.format}</li>
            <li><strong>Жанр:</strong> {product.genre}</li>
          </ul>
          <p className="mt-3">{product.description}</p>

          {/* Треклист */}
          {Array.isArray(product.tracks) && product.tracks.length > 0 && (
            <div className="mt-4">
              <h5>Треклист</h5>
              <table className="table">
                <thead className="table-light">
                  <tr>
                    <th scope="col"></th>
                    <th scope="col">Название</th>
                    <th scope="col" className="text-end">Длительность</th>
                  </tr>
                </thead>
                <tbody>
                  {product.tracks.map((track, index) => (
                    <tr key={track.id || index}>
                      <td scope="row">{track.side}{index + 1}</td>
                      <td>{track.title || "Без названия"}</td>
                      <td className="text-end">
                        {typeof track.durationSeconds === "number"
                          ? `${Math.floor(track.durationSeconds / 60)}:${("0" + (track.durationSeconds % 60)).slice(-2)}`
                          : track.durationSeconds || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
)}
        </div>

        {/* Правый блок с кнопками */}
        <div className="col-md-3">
          <div className="border rounded p-3 shadow-sm d-flex flex-column align-items-stretch">
            <h3 className="mb-3">{product.price} ₽</h3>

            {cartQty === 0 ? (
              <button
                className="btn btn-primary w-100"
                onClick={handleAddToCart}
                disabled={loading || product.stock === 0}
              >
                {product.stock === 0 ? "Нет в наличии" : "Добавить в корзину"}
              </button>
            ) : (
              <div className="d-flex justify-content-between align-items-center">
                {/* Слева — надпись "В корзине" */}
                <button className="btn btn-outline-success" disabled>В корзине</button>

                {/* Справа — кнопки + / - */}
                <div className="d-flex align-items-center">
                  <button
                    className="btn btn-outline-secondary me-2"
                    onClick={handleDecrease}
                    disabled={loading || cartQty <= 1}
                  >
                    –
                  </button>
                  <span className="mx-1 fw-bold">{cartQty}</span>
                  <button
                    className="btn btn-outline-secondary ms-2"
                    onClick={handleIncrease}
                    disabled={loading || cartQty >= product.stock}
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>  
      </div>
    </div>
  );
};

export default ProductPage;
