import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductDetails, Product } from "../services/productService";

export default function ProductDetail() {
  const { categoryCode, productId } = useParams<{ categoryCode: string; productId: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError]     = useState<string>("");

  useEffect(() => {
    if (!categoryCode || !productId) return;
    getProductDetails(categoryCode, productId)
      .then(setProduct)
      .catch(() => setError("Product not found."));
  }, [categoryCode, productId]);

  if (error)    return <div style={styles.page}><p style={styles.error}>{error}</p><Link to="/" style={styles.back}>← Back</Link></div>;
  if (!product) return <div style={styles.page}><p style={styles.info}>Loading...</p></div>;

  return (
    <div style={styles.page}>
      <Link to="/" style={styles.back}>← Back to Store</Link>
      <div style={styles.card}>
        <h1 style={styles.name}>{product.Name}</h1>
        <p style={styles.price}>${product.Price}</p>
        <div style={styles.divider} />
        <div style={styles.attrGrid}>
          {Object.entries(product).map(([key, value]) => (
            <div key={key} style={styles.attrRow}>
              <span style={styles.attrKey}>{key}</span>
              <span style={styles.attrVal}>{String(value)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page:     { maxWidth: 600, margin: "0 auto", padding: "32px 16px", fontFamily: "sans-serif" },
  back:     { display: "inline-block", marginBottom: 20, color: "#4f46e5", textDecoration: "none", fontWeight: 600 },
  card:     { background: "#fff", border: "1px solid #e0e0e0", borderRadius: 16, padding: 32, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" },
  name:     { fontSize: 26, fontWeight: 700, color: "#1a1a2e", margin: "0 0 8px" },
  price:    { fontSize: 32, fontWeight: 800, color: "#4f46e5", margin: "0 0 20px" },
  divider:  { height: 1, background: "#e0e0e0", margin: "20px 0" },
  attrGrid: { display: "flex", flexDirection: "column", gap: 12 },
  attrRow:  { display: "flex", justifyContent: "space-between", alignItems: "center" },
  attrKey:  { fontWeight: 600, color: "#555", textTransform: "capitalize" },
  attrVal:  { color: "#1a1a2e", background: "#f5f5f5", padding: "4px 12px", borderRadius: 8, fontSize: 14 },
  info:     { textAlign: "center", color: "#888" },
  error:    { color: "red" },
};
