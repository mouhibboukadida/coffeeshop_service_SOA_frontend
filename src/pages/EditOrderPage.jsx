import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getOrderById, updateOrder } from '../services/orderService';
import { getProducts } from '../services/productService';

export default function EditOrderPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);
  const [client, setClient] = useState({ nom: '', prenom: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    // Utilisation de allSettled pour ne pas bloquer si un des deux appels échoue
    Promise.allSettled([getOrderById(id), getProducts()])
      .then(([orderResult, productsResult]) => {
        if (!mounted) return;

        // 1. Traitement de la commande
        if (orderResult.status === 'fulfilled') {
          const o = orderResult.value.data || {};
          setOrder(o);
          setClient({
            nom: o.nomClient || '',
            prenom: o.prenomClient || '',
            email: o.email || '',
          });

          const mappedItems = (o.items || []).map((it) => ({
            produitId: it.produit?.id ?? it.produitId ?? null,
            nom: it.produit?.nom || 'Produit inconnu',
            prix: Number(it.produit?.prix ?? 0),
            quantite: Number(it.quantite ?? 1),
          }));
          setItems(mappedItems);
        } else {
          console.error("Erreur chargement commande:", orderResult.reason);
          setError('Commande introuvable ou serveur indisponible.');
        }

        // 2. Traitement des produits (pour le bouton "Ajouter")
        if (productsResult.status === 'fulfilled' && Array.isArray(productsResult.value.data)) {
          setProducts(productsResult.value.data);
        } else {
          console.error("Erreur chargement produits:", productsResult.reason);
          setProducts([]); // Sécurité : tableau vide pour éviter le crash au .map()
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false; };
  }, [id]);

  const updateQuantite = (produitId, value) => {
    const quantite = parseInt(value, 10);
    if (Number.isNaN(quantite) || quantite <= 0) {
      setItems((prev) => prev.filter((i) => i.produitId !== produitId));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.produitId === produitId ? { ...i, quantite } : i))
      );
    }
  };

  const addProduit = (produit) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.produitId === produit.id);
      if (existing) {
        return prev.map((i) =>
          i.produitId === produit.id ? { ...i, quantite: i.quantite + 1 } : i
        );
      }
      return [...prev, {
        produitId: produit.id,
        nom: produit.nom,
        prix: Number(produit.prix) || 0,
        quantite: 1,
      }];
    });
  };

  const total = items.reduce(
    (sum, i) => sum + (Number(i.prix) || 0) * (Number(i.quantite) || 0),
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    // CORRECTION : Filtrer les items sans produitId valide pour éviter une erreur 500
    const validItems = items.filter((i) => i.produitId != null);

    if (validItems.length === 0) {
      alert('Ajoutez au moins un article valide à la commande.');
      return;
    }

    const payload = {
      nom: client.nom,
      prenom: client.prenom,
      email: client.email,
      items: validItems.map((i) => ({
        produitId: i.produitId,
        quantite: i.quantite,
      })),
    };

    try {
      const res = await updateOrder(id, payload);
      navigate('/confirmation', { state: { order: res.data } });
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la modification. Vérifiez que le serveur est démarré.');
    }
  };

  // Rendu conditionnel
  if (loading) return <p style={{ padding: 20 }}>Chargement...</p>;
  if (error) return <p style={{ padding: 20, color: 'red' }}>{error}</p>;
  if (!order) return <p style={{ padding: 20 }}>Commande introuvable.</p>;

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20, maxWidth: 700 }}>
      <h2>✏️ Modifier la commande #{order.id}</h2>

      <h3>Informations client</h3>
      <input placeholder="Nom" value={client.nom}
        onChange={(e) => setClient({ ...client, nom: e.target.value })}
        required style={{ display: 'block', width: '100%', marginBottom: 10, padding: 8 }} />
      <input placeholder="Prénom" value={client.prenom}
        onChange={(e) => setClient({ ...client, prenom: e.target.value })}
        required style={{ display: 'block', width: '100%', marginBottom: 10, padding: 8 }} />
      <input placeholder="Email" type="email" value={client.email}
        onChange={(e) => setClient({ ...client, email: e.target.value })}
        required style={{ display: 'block', width: '100%', marginBottom: 10, padding: 8 }} />

      <h3>Articles</h3>
      {items.length === 0 && <p>Aucun article.</p>}
      {items.map((i) => (
        <div key={i.produitId || i.nom} style={{
          display: 'flex', gap: 10, alignItems: 'center',
          borderBottom: '1px solid #eee', paddingBottom: 5, marginBottom: 5
        }}>
          <span style={{ flex: 1 }}>{i.nom} — {Number(i.prix).toFixed(2)} dt</span>
          <input type="number" min="0" value={i.quantite}
            onChange={(e) => updateQuantite(i.produitId, e.target.value)}
            style={{ width: 60, padding: 4 }} />
          <span>{(Number(i.prix) * i.quantite).toFixed(2)} dt</span>
        </div>
      ))}

      <h3>Ajouter un produit</h3>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        {Array.isArray(products) && products.map((p) => (
          <button type="button" key={p.id} onClick={() => addProduit(p)}
            style={{
              background: '#4b2e2e', color: '#fff', border: 'none',
              padding: '6px 10px', borderRadius: 4, cursor: 'pointer'
            }}>
            + {p.nom}
          </button>
        ))}
      </div>

      <h3>Total : {total.toFixed(2)} dt</h3>
      <button type="submit" style={{
        background: '#4b2e2e', color: '#fff', border: 'none',
        padding: '10px 20px', borderRadius: 4, cursor: 'pointer'
      }}>
        Enregistrer les modifications
      </button>
      <Link to="/menu" style={{ marginLeft: 10 }}>Annuler</Link>
    </form>
  );
}