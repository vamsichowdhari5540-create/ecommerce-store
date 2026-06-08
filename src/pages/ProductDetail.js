import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import products from '../data/products';

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return (
    <div style={{ padding: '4rem 5vw', color: '#a0a0a0' }}>
      Product not found. <Link to="/" style={{ color: '#e8001d' }}>Go back</Link>
    </div>
  );

  return (
    <div className="detail-page">
      <a className="back-btn" onClick={() => navigate(-1)}>← Back</a>
      <div className="detail-grid">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          <p style={{ color: '#a0a0a0', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {product.category}
          </p>
          <h1>{product.name}</h1>
          <div className="rating">⭐ {product.rating} / 5</div>
          <div className="price">₹{product.price.toLocaleString()}</div>
          <p className="desc">{product.description}</p>
          <button
            className="add-btn"
            style={{ width: 'auto', padding: '0.8rem 2.5rem', fontSize: '1rem' }}
            onClick={() => {
              addToCart(product);
              navigate('/checkout');
            }}
          >
            Add to Cart →
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;