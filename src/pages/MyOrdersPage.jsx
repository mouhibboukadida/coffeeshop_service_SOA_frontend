import { useState } from 'react';
import { getOrdersByEmail } from '../services/orderService';
import { Link } from 'react-router-dom';

export default function MyOrdersPage() {
  const [email, setEmail] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await getOrdersByEmail(email);
      setOrders(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setOrders([]);
      alert('Erreur : impossible de récupérer les commandes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Mes commandes</h2>
      <form onSubmit={search} style={{ marginBottom: 20 }}>
        <input type="email" placeholder="Votre email" value={email}
          onChange={(e) => setEmail(e.target.value)} required
          style={{ padding: 8, marginRight: 10 }} />
        <button type="submit" disabled={loading}>
          {loading ? 'Recherche...' : 'Rechercher'}
        </button>
      </form>

      {orders.length === 0 && !loading && <p>Aucune commande trouvée.</p>}
      {orders.map((o) => (
        <div key={o.id} style={{
          border: '1px solid #ddd', padding: 10, marginBottom: 10, borderRadius: 6
        }}>
          <p>
            Commande #{o.id} — Total : {Number(o.total || 0).toFixed(2)} dt — {o.statut}
          </p>
          <Link to={`/edit/${o.id}`}>✏️ Modifier</Link>
        </div>
      ))}
    </div>
  );
}