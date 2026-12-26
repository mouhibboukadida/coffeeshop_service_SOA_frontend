import { useLocation, Link } from 'react-router-dom';

export default function OrderConfirmation() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) return <p style={{ padding: 20 }}>Aucune commande.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>✅ Commande confirmée</h2>
      <p>Numéro : <strong>{order.id}</strong></p>
      <p>Client : {order.nomClient} {order.prenomClient}</p>
      <p>Email : {order.email}</p>
      <p>Total : <strong>{order.total.toFixed(2)} dt</strong></p>
      <p>Taux de change EUR→TND : {order.tauxChange}</p>
      <p>Statut : {order.statut}</p>
      <Link to={`/edit/${order.id}`}>
        <button style={{
          background: '#4b2e2e', color: '#fff', border: 'none',
          padding: '10px 20px', borderRadius: 4, cursor: 'pointer', marginRight: 10
        }}>
          ✏️ Modifier la commande
        </button>
      </Link>
      <Link to="/menu"><button>Retour au menu</button></Link>
    </div>
  );
}