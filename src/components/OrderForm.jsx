import { useState } from 'react';
import { createOrder } from '../services/orderService';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function OrderForm() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [client, setClient] = useState({ nom: '', prenom: '', email: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const order = {
      nom: client.nom,
      prenom: client.prenom,
      email: client.email,
      items: cart.map((p) => ({ produitId: p.id, quantite: p.quantity })),
    };

    try {
      const res = await createOrder(order);
      clearCart();
      navigate('/confirmation', { state: { order: res.data } });
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la commande');
    }
  };

  if (cart.length === 0) return <p style={{ padding: 20 }}>Panier vide.</p>;

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20, maxWidth: 400 }}>
      <h2>Finaliser la commande</h2>
      <p>Total : <strong>{total.toFixed(2)} dt</strong></p>
      <input placeholder="Nom" value={client.nom}
        onChange={(e) => setClient({ ...client, nom: e.target.value })}
        required style={{ display: 'block', width: '100%', marginBottom: 10, padding: 8 }} />
      <input placeholder="Prénom" value={client.prenom}
        onChange={(e) => setClient({ ...client, prenom: e.target.value })}
        required style={{ display: 'block', width: '100%', marginBottom: 10, padding: 8 }} />
      <input placeholder="Email" type="email" value={client.email}
        onChange={(e) => setClient({ ...client, email: e.target.value })}
        required style={{ display: 'block', width: '100%', marginBottom: 10, padding: 8 }} />
      <button type="submit" style={{
        background: '#4b2e2e', color: '#fff', border: 'none',
        padding: '10px 20px', borderRadius: 4, cursor: 'pointer'
      }}>
        Confirmer la commande
      </button>
    </form>
  );
}