import React from 'react';

const MainProduct = ({ product, onAddToCart }) => {
  const relatedImages = [
    { src: "/Rectangle 10.png", alt: "Yellow building" },
    { src: "/Rectangle 10.1.png", alt: "Green plants" },
    { src: "/Rectangle 10.2.png", alt: "Egg balloon" }
  ];

  return (
    <section className="main-product">
      <div className="container">
        <div className="product-header">
          <h2 className="product-title">{product.title}</h2>
          <button className="add-to-cart-btn desktop-only" onClick={() => onAddToCart(product)}>
            ADD TO CART
          </button>
        </div>
        
        <div className="product-content">
          <div className="product-image-container">
            <img 
              src={product.image} 
              alt={product.title} 
              className="main-image"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/400x300/cccccc/666666?text=${encodeURIComponent(product.title)}`;
              }}
            />
            <div className="photo-of-day-label">Photo of the day</div>
            <button className="add-to-cart-btn mobile-only" onClick={() => onAddToCart(product)}>
              ADD TO CART
            </button>
          </div>
          
          <div className="product-details">
            <div className="product-details-content">
              <div className="left-column">
                <h3 className="about-title">About the {product.title}</h3>
                <div className="category">{product.category}</div>
                <div className="description">
                  <p>{product.description}</p>
                </div>
              </div>

              <div className="right-column">
                <h4 className="people-also-buy-title">People also buy</h4>
                <div className="details-section">
                  <div className="people-also-buy">
                    <div className="related-images">
                      {relatedImages.map((img, index) => (
                        <img 
                          key={index}
                          src={img.src} 
                          alt={img.alt} 
                          className="related-img"
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="details-section-2">
                    <h5>Details</h5>
                    <p>Size: 1020 x 1020 pixel</p>
                    <p>Size: 15 mb</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainProduct;
