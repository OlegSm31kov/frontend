import React, { useState, useEffect } from 'react';
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../services/Api";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-5">Загрузка...</p>;

  return (
    <>
      {/* Видео баннер */}
      <div className="position-relative">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-100"
          style={{ maxHeight: "300px", objectFit: "cover" }}
        >
          <source src="/video/banner.mp4" type="video/mp4" />
          Ваш браузер не поддерживает видео.
        </video>

        {/* <div className="position-absolute top-50 start-50 translate-middle text-white text-center">
          <h1 className="fw-bold">Добро пожаловать</h1>
          <p>Найди для себя лучшие релизы</p>
        </div> */}
      </div>

      {/* Товары */}
      <div className="container mt-4">
        <h1 className="fw-bold">найди <em>это</em> здесь.</h1>
        <h2 className="text-center mb-4">Товары</h2>
        <div className="container d-flex flex-wrap justify-content-start">
          {products.map((product) => (
            <div key={product.id} className="col-md-4 mb-4 d-flex justify-content-center">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
