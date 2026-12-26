import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div style={{
      border: '1px solid #ddd', borderRadius: 8, padding: 15,
      width: 220, boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h4>{product.nom}</h4>
      <p style={{ color: '#666', fontSize: 14 }}>{product.description}</p>
      <p><strong>{product.prix.toFixed(2)} dt</strong></p>
      <button onClick={() => addToCart(product)} style={{
        background: '#4b2e2e', color: '#fff', border: 'none',
        padding: '8px 12px', borderRadius: 4, cursor: 'pointer'
      }}>
        Ajouter au panier
      </button>
    </div>
  );
}