import React from 'react';

const FeaturedProduct = ({ product, onAddToCart }) => {
  return (
    <div className="featured-product">
      <div className="featured-content">
        <div>
          <img 
            src={product.image} 
            alt={product.title}
            className="featured-image"
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/400x300/cccccc/666666?text=${encodeURIComponent(product.title)}`;
            }}
          />
        </div>
        <div className="featured-info">
          <h1>{product.title}</h1>
          <div className="featured-price">${product.price.toFixed(2)}</div>
          <p className="featured-description">
            {product.description}
          </p>
          <button 
            className="featured-cta"
            onClick={() => onAddToCart(product)}
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProduct;
