
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RefreshCw,
  Star,
  Check
} from "lucide-react";

// Product details
const products = [
  {
    id: 1,
    name: "Premium Headphones",
    price: 2499,
    category: "Electronics",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    description:
      "Experience clear and immersive sound with these premium wireless headphones. Designed for comfort and everyday listening."
  },
  {
    id: 2,
    name: "Classic Smart Watch",
    price: 3999,
    category: "Electronics",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
    description:
      "A stylish smartwatch with a modern design. Perfect for everyday use and staying connected."
  },
  {
    id: 3,
    name: "Modern Lounge Chair",
    price: 5499,
    category: "Furniture",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
    description:
      "Bring comfort and elegance into your home with this modern lounge chair."
  },
  {
    id: 4,
    name: "Minimal Backpack",
    price: 1899,
    category: "Fashion",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
    description:
      "A practical and stylish backpack for everyday travel, college and work."
  },
  {
    id: 5,
    name: "Wireless Speaker",
    price: 2999,
    category: "Electronics",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900",
    description:
      "Enjoy your favourite music with a compact wireless speaker and rich sound."
  },
  {
    id: 6,
    name: "Premium Sunglasses",
    price: 1499,
    category: "Fashion",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
    description:
      "Complete your everyday style with these premium modern sunglasses."
  }
];

export default function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  // Find selected product
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Product not found
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you are looking for is unavailable.</p>

        <button onClick={() => navigate("/")}>
          <ArrowLeft size={18} />
          Back to Store
        </button>
      </div>
    );
  }

  // Add product to existing cart
  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <div className="product-details-page">

      {/* Back Button */}
      <button
        className="details-back-btn"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={18} />
        Back to Store
      </button>

      <div className="details-container">

        {/* Product Image */}
        <div className="details-image-section">

          <img
            src={product.image}
            alt={product.name}
          />

          <span className="details-product-tag">
            POPULAR PRODUCT
          </span>

          <button
            className={`details-wishlist ${liked ? "liked" : ""}`}
            onClick={() => setLiked(!liked)}
            aria-label="Toggle wishlist"
          >
            <Heart
              fill={liked ? "currentColor" : "none"}
              size={22}
            />
          </button>

        </div>

        {/* Product Information */}
        <div className="details-info-section">

          <span className="details-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          {/* Rating */}
          <div className="details-rating">

            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={17}
                  fill="currentColor"
                />
              ))}
            </div>

            <span>{product.rating} / 5 Rating</span>

          </div>

          {/* Price */}
          <h2 className="details-price">
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-divider"></div>

          {/* Availability */}
          <div className="details-availability">
            <Check size={18} />
            <span>Available for purchase</span>
          </div>

          {/* Quantity */}
          <div className="details-quantity">

            <span>Quantity</span>

            <div className="quantity-controls">

              <button
                onClick={() =>
                  setQuantity((previous) =>
                    Math.max(1, previous - 1)
                  )
                }
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((previous) => previous + 1)
                }
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>

            </div>

          </div>

          {/* Total Price */}
          <div className="details-subtotal">
            <span>Total Price</span>

            <strong>
              ₹{(product.price * quantity).toLocaleString("en-IN")}
            </strong>
          </div>

          {/* Add to Cart */}
          <button
            className={`details-add-btn ${added ? "added" : ""}`}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <Check size={20} />
                Added to Cart!
              </>
            ) : (
              <>
                <ShoppingCart size={20} />
                Add to Cart
              </>
            )}
          </button>

          {/* Benefits */}
          <div className="details-benefits">

            <div>
              <Truck size={23} />
              <span>Free Shipping</span>
            </div>

            <div>
              <ShieldCheck size={23} />
              <span>Secure Shopping</span>
            </div>

            <div>
              <RefreshCw size={23} />
              <span>Easy Returns</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
