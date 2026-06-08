import React from 'react';
import { Link } from 'react-router-dom';

function Checkout({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="checkout-page">
      <h1>Your <span>Cart</span></h1>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/" style={{ color: '#e8001d', marginTop: '1rem', display: 'inline-block' }}>
            ← Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString()} × {item.qty}</p>
                <p style={{ color: '#a0a0a0', fontSize: '0.85rem' }}>
                  Subtotal: ₹{(item.price * item.qty).toLocaleString()}
                </p>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="checkout-total">
            <div>
              <h2>Total Amount</h2>
              <p style={{ color: '#a0a0a0', fontSize: '0.85rem' }}>
                {cart.length} item(s)
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              <span>₹{total.toLocaleString()}</span>
              <button className="checkout-btn">
                Proceed to Pay →
              </button>
            </div>
          </div>

          <Link to="/" style={{ 
            display: 'inline-block', 
            marginTop: '1.5rem', 
            color: '#a0a0a0', 
            fontSize: '0.9rem' 
          }}>
            ← Continue Shopping
          </Link>
        </>
      )}
    </div>
  );
}

export default Checkout;