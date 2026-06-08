import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cart }) {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Shop<span>.</span>
      </Link>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/checkout">Cart</Link></li>
      </ul>
      <Link to="/checkout" className="cart-btn">
        🛒 Cart ({totalItems})
      </Link>
    </nav>
  );
}

export default Navbar;