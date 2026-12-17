
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import {
  ShoppingCart, Heart, Search, Menu, X,
  Plus, Minus, Trash2, Star, Truck,
  ShieldCheck, RefreshCw, Headphones, ArrowRight
} from "lucide-react";

import ProductDetails from "./components/ProductDetails";
import "./App.css";

const products = [
  { id: 1, name: "Premium Headphones", category: "Electronics", price: 2499, rating: 4.8, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700" },
  { id: 2, name: "Classic Smart Watch", category: "Electronics", price: 3999, rating: 4.7, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700" },
  { id: 3, name: "Modern Lounge Chair", category: "Furniture", price: 5499, rating: 4.9, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700" },
  { id: 4, name: "Minimal Backpack", category: "Fashion", price: 1899, rating: 4.6, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" },
  { id: 5, name: "Wireless Speaker", category: "Electronics", price: 2999, rating: 4.8, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700" },
  { id: 6, name: "Premium Sunglasses", category: "Fashion", price: 1499, rating: 4.5, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700" }
];

function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nova-cart")) || [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nova-wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("nova-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("nova-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product, quantity = 1) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...previous, { ...product, quantity }];
    });
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Store
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/product/:id"
          element={<ProductDetails onAddToCart={addToCart} />}
        />

        <Route
          path="*"
          element={
            <div className="product-not-found">
              <h2>Page Not Found</h2>
              <a href="/">Back to Store</a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

function Store({ cart, setCart, wishlist, setWishlist, addToCart }) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2000);
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    notify("Product added to cart!");
  };

  const updateQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
    notify("Product removed");
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);

    setWishlist((previous) =>
      exists
        ? previous.filter((item) => item.id !== product.id)
        : [...previous, product]
    );

    notify(exists ? "Removed from wishlist" : "Added to wishlist!");
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="logo">
          NOVA<span>STORE.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <div className="nav-actions">
          <button
            className="icon-btn wishlist-nav"
            onClick={() => {
              setCategory("All");
              setSearch("");
              document.getElementById("products")?.scrollIntoView({
                behavior: "smooth"
              });
            }}
          >
            <Heart />
            <span>{wishlist.length}</span>
          </button>

          <button className="icon-btn cart-nav" onClick={() => setCartOpen(true)}>
            <ShoppingCart />
            <span>{cartCount}</span>
          </button>

          <button
            className="icon-btn mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO NOVA STORE</p>
          <h1>Discover Your<br /><span>New Favorites.</span></h1>

          <p className="hero-description">
            Explore premium products, modern designs and everyday essentials.
            Quality shopping starts here.
          </p>

          <a href="#products" className="primary-btn">
            Explore Collection <ArrowRight size={18} />
          </a>

          <div className="hero-stats">
            <div><strong>500+</strong><small>Products</small></div>
            <div><strong>10K+</strong><small>Customers</small></div>
            <div><strong>4.9/5</strong><small>Rating</small></div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1100"
            alt="NOVA Store collection"
          />
          <div className="hero-image-label">
            <span>NEW COLLECTION</span>
            <strong>Style meets quality.</strong>
          </div>
        </div>
      </section>

      <section className="features">
        <div><Truck /><span><strong>Free Shipping</strong><small>On selected orders</small></span></div>
        <div><ShieldCheck /><span><strong>Secure Shopping</strong><small>Protected checkout</small></span></div>
        <div><RefreshCw /><span><strong>Easy Returns</strong><small>Simple return process</small></span></div>
        <div><Headphones /><span><strong>Customer Support</strong><small>We're here to help</small></span></div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Featured Products<span>.</span></h2>
            <p>Find something you'll love.</p>
          </div>
        </div>

        <div className="shop-controls">
          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="category-buttons">
            {["All", "Electronics", "Furniture", "Fashion"].map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => {
            const liked = wishlist.some((item) => item.id === product.id);

            return (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />

                  <button
                    className={`heart-btn ${liked ? "liked" : ""}`}
                    onClick={() => toggleWishlist(product)}
                    aria-label="Toggle wishlist"
                  >
                    <Heart fill={liked ? "currentColor" : "none"} />
                  </button>

                  <span className="product-tag">POPULAR</span>
                </div>

                <div className="product-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>

                  <div className="rating">
                    <Star fill="currentColor" size={15} /> {product.rating}
                  </div>

                  <div className="product-bottom">
                    <strong>₹{product.price.toLocaleString("en-IN")}</strong>

                    <button onClick={() => handleAddToCart(product)}>
                      <Plus size={17} /> Add
                    </button>
                  </div>

                  <button
                    className="view-details-btn"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    View Details <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-products">
            No products found. Try another search.
          </p>
        )}
      </section>

      <section className="promo">
        <div>
          <p className="eyebrow">SPECIAL COLLECTION</p>
          <h2>Make Every Day<br />A Little More Special.</h2>
          <a href="#products" className="primary-btn">
            Shop Now <ArrowRight size={18} />
          </a>
        </div>

        <div className="promo-image">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800"
            alt="Collection"
          />
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="eyebrow">ABOUT NOVA</p>
        <h2>Shopping made simple.<br /><span>Style made personal.</span></h2>
        <p>
          NOVA STORE brings together quality, style and convenience.
          Discover products that make your everyday life better.
        </p>
      </section>

      <footer id="contact">
        <a href="#home" className="logo">NOVA<span>STORE.</span></a>
        <p>Discover more. Live better.</p>
        <p>© 2026 NOVA STORE. Demo storefront.</p>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <div>
                <h2>Your Cart</h2>
                <p>{cartCount} items</p>
              </div>
              <button className="icon-btn" onClick={() => setCartOpen(false)}>
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingCart size={45} />
                <h3>Your cart is empty</h3>
                <p>Add some products to get started.</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <strong>
                          ₹{item.price.toLocaleString("en-IN")}
                        </strong>

                        <div className="quantity">
                          <button onClick={() => updateQuantity(item.id, -1)}>
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)}>
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <div>
                    <span>Subtotal</span>
                    <strong>₹{total.toLocaleString("en-IN")}</strong>
                  </div>
                  <div><span>Shipping</span><strong>FREE</strong></div>
                  <div className="grand-total">
                    <span>Total</span>
                    <strong>₹{total.toLocaleString("en-IN")}</strong>
                  </div>

                  <button
                    className="checkout-btn"
                    onClick={() => notify("Demo checkout – no payment processed.")}
                  >
                    Continue to Checkout
                  </button>

                  <small>
                    This is a demo checkout. No real payment is collected.
                  </small>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
