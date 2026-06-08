import React from 'react';
import { useNavigate } from 'react-router-dom';
import products from '../data/products';

function Home({ addToCart }) {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1 className="home-title">Featured <span>Products</span></h1>
      <p className="home-sub">Handpicked items just for you</p>
      <div className="products-grid">
        {products.map(product => (
          <div
            key={product.id}
            className="product-card"
          >
            <img
              src={product.image}
              alt={product.name}
              onClick={() => navigate(`/product/${product.id}`)}
            />
            <div className="product-card-info">
              <h3 onClick={() => navigate(`/product/${product.id}`)}>
                {product.name}
              </h3>
              <div className="price">₹{product.price.toLocaleString()}</div>
              <div className="rating">⭐ {product.rating} / 5</div>
              <button
                className="add-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;