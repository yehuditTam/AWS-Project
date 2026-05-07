import { useState } from "react";
import { Link } from "react-router-dom";
import { getProductsByCategory, ProductSummary } from "../services/productService";

const CATEGORIES = [
  { code: "ELECTRONICS", emoji: "💻" },
  { code: "CLOTHING",    emoji: "👕" },
  { code: "BOOKS",       emoji: "📚" },
  { code: "HOME",        emoji: "🏠" },
  { code: "SPORTS",      emoji: "🏋️" },
  { code: "BEAUTY",      emoji: "💄" },
];

export default function ProductList() {
  const [products, setProducts]         = useState<ProductSummary[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState<string>("");

  const handleCategoryClick = async (code: string) => {
    setActiveCategory(code);
    setLoading(true);
    setError("");
    try {
      setProducts(await getProductsByCategory(code));
    } catch {
      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🛍️ Product Store</h1>

      <div style={styles.categoryGrid}>
        {CATEGORIES.map(({ code, emoji }) => (
          <button
            key={code}
            onClick={() => handleCategoryClick(code)}
            style={{ ...styles.categoryBtn, ...(activeCategory === code ? styles.categoryBtnActive : {}) }}
          >
            <span style={{ fontSize: 28 }}>{emoji}</span>
            <span>{code}</span>
          </button>
        ))}
      </div>

      {loading && <p style={styles.info}>Loading...</p>}
      {error   && <p style={styles.error}>{error}</p>}

      {!loading && products.length > 0 && (
        <>
          <h2 style={styles.subtitle}>{activeCategory}</h2>
          <div style={styles.productGrid}>
            {products.map((p) => (
              <Link key={p.ProductId} to={`/product/${activeCategory}/${p.ProductId}`} style={styles.card}>
                <span style={styles.cardName}>{p.Name}</span>
                <span style={styles.cardId}>{p.ProductId}</span>
                <span style={styles.cardPrice}>${p.Price}</span>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page:            { maxWidth: 900, margin: "0 auto", padding: "32px 16px", fontFamily: "sans-serif" },
  title:           { textAlign: "center", fontSize: 32, marginBottom: 24, color: "#1a1a2e" },
  subtitle:        { fontSize: 22, margin: "24px 0 12px", color: "#16213e" },
  categoryGrid:    { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 },
  categoryBtn:     { display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "16px 8px", border: "2px solid #e0e0e0", borderRadius: 12, background: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600, color: "#333", transition: "all 0.2s" },
  categoryBtnActive: { borderColor: "#4f46e5", background: "#eef2ff", color: "#4f46e5" },
  productGrid:     { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 },
  card:            { display: "flex", flexDirection: "column", gap: 8, padding: 16, border: "1px solid #e0e0e0", borderRadius: 12, background: "#fff", textDecoration: "none", color: "inherit", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "transform 0.2s" },
  cardName:        { fontWeight: 600, fontSize: 15, color: "#1a1a2e" },
  cardId:          { fontSize: 12, color: "#888" },
  cardPrice:       { fontSize: 18, fontWeight: 700, color: "#4f46e5" },
  info:            { textAlign: "center", color: "#888" },
  error:           { textAlign: "center", color: "red" },
};
