import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useCart();
  const count = cart.reduce((s, p) => s + p.quantity, 0);

  return (
    <nav style={{
      display: 'flex', gap: 20, padding: 15,
      background: '#4b2e2e', color: '#fff', alignItems: 'center'
    }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 'bold' }}>☕ Coffeshop</Link>
      <Link to="/menu" style={{ color: '#fff' }}>Menu</Link>
      <Link to="/cart" style={{ color: '#fff' }}>Panier ({count})</Link>
      <Link to="/my-orders" style={{ color: '#fff' }}>Mes commandes</Link>
    </nav>
  );
}