import React, { useState } from 'react';

const Header = ({ cartItems, onClearCart }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <h1 className="logo">BEJAMAS_</h1>
          <div className="cart-container">
            <div className="cart-icon" onClick={toggleCart}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 13V17C17 17.6 17.4 18 18 18C18.6 18 19 17.6 19 17V13M9 19.5C9.8 19.5 10.5 20.2 10.5 21S9.8 22.5 9 22.5 7.5 21.8 7.5 21 8.2 19.5 9 19.5ZM20 19.5C20.8 19.5 21.5 20.2 21.5 21S20.8 22.5 20 22.5 18.5 21.8 18.5 21 19.2 19.5 20 19.5Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </div>
            
            {/* Cart Dropdown */}
            <div className={`cart-dropdown ${isCartOpen ? 'active' : ''}`}>
              <div className="cart-content">
                {cartItems.length > 0 ? (
                  <>
                    {cartItems.map((item) => (
                      <div key={item.id} className="cart-item">
                        <div className="cart-item-info">
                          <h3 className="cart-item-name">{item.name}</h3>
                          <div className="cart-item-price">${item.price.toFixed(2)}</div>
                        </div>
                        <div className="cart-item-image">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="cart-product-image"
                            onError={(e) => {
                              e.target.src = `https://via.placeholder.com/80x120/cccccc/666666?text=${encodeURIComponent(item.name)}`;
                            }}
                          />
                        </div>
                      </div>
                    ))}
                    <div className="cart-separator"></div>
                    <div className="cart-actions">
                      <button className="cart-clear-btn" onClick={onClearCart}>
                        CLEAR
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="cart-item">
                    <div className="cart-item-info">
                      <h3 className="cart-item-name">Your cart is empty</h3>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;