import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      {product.bestSeller && (
        <div className="best-seller-label">Best Seller</div>
      )}
      <img 
        src={product.image} 
        alt={product.name}
        className="product-image"
        onError={(e) => {
          e.target.src = `https://via.placeholder.com/280x250/cccccc/666666?text=${encodeURIComponent(product.name)}`;
        }}
      />
      <div className="product-info">
        <div className="product-cart-text" onClick={() => onAddToCart(product)}>
          ADD TO CART
        </div>
      </div>
      <div className="product-details">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">${product.price.toFixed(2)}</div>
      </div>
    </div>
  );
};

export default ProductCard;