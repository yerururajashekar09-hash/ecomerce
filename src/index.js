import React, { useState, useMemo } from "react";
import ReactDOM from "react-dom/client";

// ---------- PRODUCT DATA (20+ items, 5 sections) ----------
const CATEGORIES = [
  "All",
  "Menswear",
  "Womenswear",
  "Kidswear",
  "Electronics",
  "Food & Grocery",
];

const PRODUCTS = [
  // Menswear
  {
    id: 1,
    name: "Men's Casual T-Shirt",
    price: 599,
    category: "Menswear",
    image:
      "https://via.placeholder.com/400x260?text=Menswear+T-Shirt",
  },
  {
    id: 2,
    name: "Men's Denim Jeans",
    price: 1499,
    category: "Menswear",
    image:
      "https://via.placeholder.com/400x260?text=Menswear+Jeans",
  },
  {
    id: 3,
    name: "Men's Formal Shirt",
    price: 1299,
    category: "Menswear",
    image:
      "https://via.placeholder.com/400x260?text=Menswear+Shirt",
  },
  {
    id: 4,
    name: "Men's Hoodie",
    price: 1799,
    category: "Menswear",
    image:
      "https://via.placeholder.com/400x260?text=Menswear+Hoodie",
  },

  // Womenswear
  {
    id: 5,
    name: "Women's Summer Dress",
    price: 1699,
    category: "Womenswear",
    image:
      "https://via.placeholder.com/400x260?text=Womenswear+Dress",
  },
  {
    id: 6,
    name: "Women's Kurti",
    price: 899,
    category: "Womenswear",
    image:
      "https://via.placeholder.com/400x260?text=Womenswear+Kurti",
  },
  {
    id: 7,
    name: "Women's Jeans",
    price: 1399,
    category: "Womenswear",
    image:
      "https://via.placeholder.com/400x260?text=Womenswear+Jeans",
  },
  {
    id: 8,
    name: "Women's Handbag",
    price: 1199,
    category: "Womenswear",
    image:
      "https://via.placeholder.com/400x260?text=Womenswear+Bag",
  },

  // Kidswear
  {
    id: 9,
    name: "Kids Printed T-Shirt",
    price: 499,
    category: "Kidswear",
    image:
      "https://via.placeholder.com/400x260?text=Kidswear+T-Shirt",
  },
  {
    id: 10,
    name: "Kids Shorts Set",
    price: 699,
    category: "Kidswear",
    image:
      "https://via.placeholder.com/400x260?text=Kidswear+Set",
  },
  {
    id: 11,
    name: "Kids Frock",
    price: 799,
    category: "Kidswear",
    image:
      "https://via.placeholder.com/400x260?text=Kidswear+Frock",
  },
  {
    id: 12,
    name: "Kids School Shoes",
    price: 999,
    category: "Kidswear",
    image:
      "https://via.placeholder.com/400x260?text=Kidswear+Shoes",
  },

  // Electronics
  {
    id: 13,
    name: "Smartphone",
    price: 15999,
    category: "Electronics",
    image:
      "https://via.placeholder.com/400x260?text=Smartphone",
  },
  {
    id: 14,
    name: "Wireless Earbuds",
    price: 2499,
    category: "Electronics",
    image:
      "https://via.placeholder.com/400x260?text=Earbuds",
  },
  {
    id: 15,
    name: "Smart Watch",
    price: 3499,
    category: "Electronics",
    image:
      "https://via.placeholder.com/400x260?text=Smart+Watch",
  },
  {
    id: 16,
    name: "Laptop",
    price: 49999,
    category: "Electronics",
    image:
      "https://via.placeholder.com/400x260?text=Laptop",
  },

  // Food & Grocery
  {
    id: 17,
    name: "Basmati Rice (5kg)",
    price: 699,
    category: "Food & Grocery",
    image:
      "https://via.placeholder.com/400x260?text=Basmati+Rice",
  },
  {
    id: 18,
    name: "Sunflower Oil (1L)",
    price: 189,
    category: "Food & Grocery",
    image:
      "https://via.placeholder.com/400x260?text=Sunflower+Oil",
  },
  {
    id: 19,
    name: "Mixed Fruits Pack",
    price: 249,
    category: "Food & Grocery",
    image:
      "https://via.placeholder.com/400x260?text=Fruits+Pack",
  },
  {
    id: 20,
    name: "Snacks Combo Pack",
    price: 299,
    category: "Food & Grocery",
    image:
      "https://via.placeholder.com/400x260?text=Snacks+Combo",
  },
];

// ---------- MAIN APP ----------
function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory =
        category === "All" || p.category === category;
      const matchesSearch = p.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const cartTotalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartTotalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleChangeQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <div style={styles.app}>
      <Header totalItems={cartTotalItems} totalPrice={cartTotalPrice} />

      <main style={styles.main}>
        <section style={styles.leftColumn}>
          <Banner />
          <Filters
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
          />
          <ProductList
            products={filteredProducts}
            onAddToCart={handleAddToCart}
          />
        </section>

        <aside style={styles.rightColumn}>
          <Cart
            cart={cart}
            onChangeQty={handleChangeQty}
            onRemove={handleRemove}
            onClear={clearCart}
            totalPrice={cartTotalPrice}
          />
        </aside>
      </main>

      <Footer />
    </div>
  );
}

// ---------- HEADER ----------
function Header({ totalItems, totalPrice }) {
  return (
    <header style={styles.header}>
      <div>
        <h1 style={{ margin: 0 }}>MegaMart</h1>
        <p style={{ margin: 0, fontSize: 13 }}>
          Single-file React E-commerce • Multiple Sections
        </p>
      </div>

      <div style={styles.headerCart}>
        <span style={{ fontSize: 20 }}>🛒</span>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12 }}>Items: {totalItems}</div>
          <div style={{ fontWeight: 600 }}>₹{totalPrice}</div>
        </div>
      </div>
    </header>
  );
}

// ---------- BANNER ----------
function Banner() {
  return (
    <div style={styles.banner}>
      <div>
        <h2 style={{ margin: 0 }}>Big Savings Festival 🎉</h2>
        <p style={{ margin: "4px 0 0", fontSize: 14 }}>
          Fashion, Electronics, Groceries – all in one place.
        </p>
      </div>
      <button
        style={styles.bannerButton}
        onClick={() =>
          window.scrollTo({ top: 280, behavior: "smooth" })
        }
      >
        Start Shopping
      </button>
    </div>
  );
}

// ---------- FILTERS ----------
function Filters({ search, setSearch, category, setCategory }) {
  return (
    <div style={styles.filters}>
      <input
        type="text"
        value={search}
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
        style={styles.searchInput}
      />

      <div style={styles.categoryList}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            style={{
              ...styles.categoryButton,
              ...(category === cat ? styles.categoryButtonActive : {}),
            }}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------- PRODUCT LIST ----------
function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <p style={{ padding: 16 }}>
        No products found. Try another category or search term.
      </p>
    );
  }

  return (
    <div style={styles.productGrid}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

// ---------- PRODUCT CARD ----------
function ProductCard({ product, onAddToCart }) {
  return (
    <div style={styles.productCard}>
      <div style={styles.productImageWrapper}>
        <img
          src={product.image}
          alt={product.name}
          style={styles.productImage}
        />
      </div>
      <div style={styles.productInfo}>
        <span style={styles.productCategoryBadge}>
          {product.category}
        </span>
        <h3 style={styles.productName}>{product.name}</h3>
        <div style={styles.productBottomRow}>
          <span style={styles.productPrice}>₹{product.price}</span>
          <button
            style={styles.addToCartButton}
            onClick={() => onAddToCart(product)}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- CART ----------
function Cart({ cart, onChangeQty, onRemove, onClear, totalPrice }) {
  return (
    <div style={styles.cart}>
      <h2 style={{ marginTop: 0 }}>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty. Add some items 🛍️</p>
      ) : (
        <>
          <div style={styles.cartItems}>
            {cart.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <div style={{ flex: 1 }}>
                  <div style={styles.cartItemName}>{item.name}</div>
                  <div style={styles.cartItemPrice}>
                    ₹{item.price} × {item.qty} ={" "}
                    <strong>₹{item.price * item.qty}</strong>
                  </div>
                </div>
                <div style={styles.cartItemControls}>
                  <button
                    style={styles.qtyButton}
                    onClick={() => onChangeQty(item.id, item.qty - 1)}
                  >
                    -
                  </button>
                  <span style={styles.qtyDisplay}>{item.qty}</span>
                  <button
                    style={styles.qtyButton}
                    onClick={() => onChangeQty(item.id, item.qty + 1)}
                  >
                    +
                  </button>
                  <button
                    style={styles.removeButton}
                    onClick={() => onRemove(item.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.cartFooter}>
            <div style={styles.cartTotalRow}>
              <span>Total:</span>
              <strong>₹{totalPrice}</strong>
            </div>
            <div style={styles.cartButtonsRow}>
              <button style={styles.clearCartButton} onClick={onClear}>
                Clear Cart
              </button>
              <button
                style={styles.checkoutButton}
                onClick={() =>
                  alert("Demo only 🙂 You can integrate real payments here.")
                }
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ---------- FOOTER ----------
function Footer() {
  return (
    <footer style={styles.footer}>
      <small>
        Single-file React demo. Later you can split into components
        (Header, Filters, ProductList, Cart, etc.).
      </small>
    </footer>
  );
}

// ---------- STYLES ----------
const styles = {
  app: {
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    color: "#111827",
  },
  header: {
    padding: "16px 24px",
    backgroundColor: "#111827",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 20,
  },
  headerCart: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#1f2937",
    padding: "6px 12px",
    borderRadius: 999,
  },
  main: {
    display: "flex",
    gap: 16,
    padding: 16,
    flexWrap: "wrap",
    alignItems: "flex-start",
  },
  leftColumn: {
    flex: 3,
    minWidth: 280,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  rightColumn: {
    flex: 2,
    minWidth: 260,
  },
  banner: {
    background:
      "linear-gradient(135deg, #4f46e5, #ec4899)",
    color: "white",
    padding: 16,
    borderRadius: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  bannerButton: {
    borderRadius: 999,
    border: "none",
    padding: "8px 16px",
    backgroundColor: "white",
    color: "#111827",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 14,
  },
  filters: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
  },
  searchInput: {
    width: "100%",
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #d1d5db",
    marginBottom: 12,
    outline: "none",
    fontSize: 14,
  },
  categoryList: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryButton: {
    borderRadius: 999,
    padding: "6px 12px",
    border: "1px solid #d1d5db",
    backgroundColor: "white",
    fontSize: 13,
    cursor: "pointer",
  },
  categoryButtonActive: {
    backgroundColor: "#111827",
    color: "white",
    borderColor: "#111827",
  },
  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
    gap: 16,
  },
  productCard: {
    backgroundColor: "white",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
  },
  productImageWrapper: {
    width: "100%",
    height: 160,
    overflow: "hidden",
  },
  productImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  productInfo: {
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  productCategoryBadge: {
    display: "inline-block",
    fontSize: 11,
    padding: "2px 8px",
    borderRadius: 999,
    backgroundColor: "#e5e7eb",
    color: "#374151",
  },
  productName: {
    margin: 0,
    fontSize: 15,
  },
  productBottomRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  productPrice: {
    fontWeight: 700,
    fontSize: 15,
  },
  addToCartButton: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#111827",
    color: "white",
    cursor: "pointer",
    fontSize: 13,
  },
  cart: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    position: "sticky",
    top: 80,
  },
  cartItems: {
    maxHeight: 320,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginBottom: 12,
  },
  cartItem: {
    display: "flex",
    gap: 8,
    paddingBottom: 6,
    borderBottom: "1px solid #e5e7eb",
    alignItems: "center",
  },
  cartItemName: {
    fontSize: 14,
    fontWeight: 500,
  },
  cartItemPrice: {
    fontSize: 12,
    color: "#4b5563",
  },
  cartItemControls: {
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  qtyButton: {
    borderRadius: 6,
    border: "1px solid #d1d5db",
    padding: "2px 6px",
    backgroundColor: "white",
    cursor: "pointer",
  },
  qtyDisplay: {
    minWidth: 18,
    textAlign: "center",
    fontSize: 13,
  },
  removeButton: {
    borderRadius: 6,
    border: "none",
    padding: "2px 6px",
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    cursor: "pointer",
    fontSize: 12,
  },
  cartFooter: {
    borderTop: "1px solid #e5e7eb",
    paddingTop: 8,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  cartTotalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 14,
  },
  cartButtonsRow: {
    display: "flex",
    gap: 8,
    justifyContent: "flex-end",
    flexWrap: "wrap",
  },
  clearCartButton: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "1px solid #ef4444",
    backgroundColor: "white",
    color: "#b91c1c",
    cursor: "pointer",
    fontSize: 13,
  },
  checkoutButton: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#16a34a",
    color: "white",
    cursor: "pointer",
    fontSize: 13,
  },
  footer: {
    padding: 12,
    textAlign: "center",
    fontSize: 12,
    color: "#6b7280",
  },
};

// ---------- MOUNT REACT ----------
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
