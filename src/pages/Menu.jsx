import { useEffect, useState } from 'react';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';

export default function Menu() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categorie, setCategorie] = useState('Toutes');

  useEffect(() => {
    getProducts()
      .then((res) => setProducts(res.data))
      .catch((err) => {
        console.error('Backend indisponible', err);
        setProducts([

        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  // Récupérer les catégories uniques depuis les produits
  const categories = ['Toutes', ...new Set(products.map((p) => p.categorie).filter(Boolean))];

  // Filtrer les produits selon la catégorie sélectionnée
  const produitsFiltres =
    categorie === 'Toutes'
      ? products
      : products.filter((p) => p.categorie === categorie);

  return (
    <div style={{ padding: 20 }}>
      <h2>Notre Menu</h2>

      {/* Liste déroulante de catégories */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ marginRight: 10, fontWeight: 'bold' }}>
          Catégorie :
        </label>
        <select
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
          style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Chargement...</p>
      ) : produitsFiltres.length === 0 ? (
        <p>Aucun produit dans cette catégorie.</p>
      ) : (
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {produitsFiltres.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}