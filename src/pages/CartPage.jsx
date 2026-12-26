import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const { cart, removeFromCart, total, clearCart } = useCart();

  return (
    <div style={{ padding: 20 }}>
      <h2>Mon Panier</h2>
      {cart.length === 0 && <p>Votre panier est vide.</p>}
      {cart.map((p) => (
        <div key={p.id} style={{
          display: 'flex', gap: 10, marginBottom: 10,
          alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: 5
        }}>
          <span style={{ flex: 1 }}>{p.nom} x{p.quantity}</span>
          <span>{(p.prix * p.quantity).toFixed(2)} dt</span>
          <button onClick={() => removeFromCart(p.id)}>Supprimer</button>
        </div>
      ))}
      {cart.length > 0 && (
        <>
          <h3>Total : {total.toFixed(2)} dt</h3>
          <Link to="/order">
            <button style={{
              background: '#4b2e2e', color: '#fff', border: 'none',
              padding: '10px 20px', borderRadius: 4, cursor: 'pointer'
            }}>
              Passer la commande
            </button>
          </Link>
          <button onClick={clearCart} style={{ marginLeft: 10 }}>Vider</button>
        </>
      )}
    </div>
  );
}