import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import CartItemCard from "../components/CartItemCard";
import { getCart, updateCartQuantity, removeFromCart, clearCart } from "../services/Api";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [itemLoading, setItemLoading] = useState({}); // { [productId]: boolean }
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const setItemBusy = (productId, busy) =>
    setItemLoading(prev => ({ ...prev, [productId]: busy }));

  const normalizeList = (list) => {
    return (Array.isArray(list) ? list : (list?.items ?? []))
      .map(i => {
        if (!i) return null;
        if (i.product) {
          const p = i.product;
          return {
            id: i.id ?? p.id,
            product: {
              id: p.id,
              artistName: p.artistName ?? "",
              releaseTitle: p.releaseTitle ?? "",
              format: p.format ?? "",
              price: Number(p.price ?? 0),
              coverUrl: p.coverUrl ?? null,
              stock: Number(p.stock ?? Infinity)
            },
            quantity: Number(i.quantity ?? 0)
          };
        }
        // плоская структура
        return {
          id: i.id ?? i.productId,
          product: {
            id: i.productId,
            artistName: i.artistName ?? "",
            releaseTitle: i.releaseTitle ?? "",
            format: i.format ?? "",
            price: Number(i.price ?? 0),
            coverUrl: i.coverUrl ?? null,
            stock: Number(i.stock ?? Infinity)
          },
          quantity: Number(i.quantity ?? 0)
        };
      })
      .filter(Boolean)
      .filter(x => x.product && x.product.id);
  };

  const fetchCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCart();
      const normalized = normalizeList(data);
      setCartItems(normalized);
    } catch (e) {
      console.error("Ошибка загрузки корзины:", e);
      setError(e.message || "Не удалось загрузить корзину");
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const handleIncrease = async (productId) => {
    const item = cartItems.find(ci => ci.product?.id === productId);
    if (!item) return;

    const stock = Number(item.product.stock ?? Infinity);
    if (item.quantity >= stock) {
      setError("Нельзя добавить больше, чем есть на складе");
      return;
    }

    setError(null);
    setItemBusy(productId, true);
    try {
      // Запрос к API: устанавливаем новое количество. После запроса актуализируем корзину.
      const newQty = Math.min(item.quantity + 1, stock);
      await updateCartQuantity(productId, newQty);
      await fetchCart(); // ключ: получить свежие данные, чтобы увидеть stock и quantity с сервера
    } catch (e) {
      console.error("Ошибка увеличения количества:", e);
      setError(e.message || "Не удалось увеличить количество");
    } finally {
      setItemBusy(productId, false);
    }
  };

  const handleDecrease = async (productId) => {
    const item = cartItems.find(ci => ci.product?.id === productId);
    if (!item || item.quantity <= 1) return;

    setError(null);
    setItemBusy(productId, true);
    try {
      const newQty = Math.max(1, item.quantity - 1);
      await updateCartQuantity(productId, newQty);
      await fetchCart();
    } catch (e) {
      console.error("Ошибка уменьшения количества:", e);
      setError(e.message || "Не удалось уменьшить количество");
    } finally {
      setItemBusy(productId, false);
    }
  };

  const handleRemove = async (productId) => {
    setError(null);
    setItemBusy(productId, true);
    try {
      await removeFromCart(productId);
      // можно рефрешить корзину или удалить локально:
      setCartItems(prev => prev.filter(ci => ci.product.id !== productId));
    } catch (e) {
      console.error("Ошибка удаления из корзины:", e);
      setError(e.message || "Не удалось удалить товар");
    } finally {
      setItemBusy(productId, false);
    }
  };

  const handleClear = async () => {
    setLoading(true);
    setError(null);
    try {
      await clearCart();
      setCartItems([]);
    } catch (e) {
      console.error("Ошибка очистки корзины:", e);
      setError(e.message || "Не удалось очистить корзину");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = () => {
    navigate("/checkout"); // путь к странице оформления заказа
  };

  const totalItems = cartItems.reduce((s, i) => s + (i.quantity || 0), 0);
  const totalPrice = cartItems.reduce((s, i) => s + ((i.product?.price || 0) * (i.quantity || 0)), 0);

  return (
    <div className="container mt-4">
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        <div className="col-md-8">
          <h3 className="mb-4">Корзина</h3>

          {loading ? (
            <p>Загрузка...</p>
          ) : cartItems.length === 0 ? (
            <p>Корзина пуста</p>
          ) : (
            cartItems.map(item => (
              <CartItemCard
                key={item.id ?? item.product.id}
                item={item}
                loading={!!itemLoading[item.product.id]}
                onIncrease={() => handleIncrease(item.product.id)}
                onDecrease={() => handleDecrease(item.product.id)}
                onRemove={() => handleRemove(item.product.id)}
              />
            ))
          )}
        </div>

        <div className="col-md-4">
          <div className="border rounded p-3">
            <h5>Товаров: {totalItems}</h5>
            <h4 className="mt-3 mb-4">{totalPrice.toLocaleString()} ₽</h4>

            <button className="btn btn-primary w-100 mb-2" disabled={cartItems.length === 0} onClick={handleCheckout}>Оформить заказ</button>
            <button className="btn btn-outline-danger w-100" disabled={cartItems.length === 0} onClick={handleClear}>Очистить корзину</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
