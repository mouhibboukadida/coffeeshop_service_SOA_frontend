import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>☕ Bienvenue au Coffeshop</h1>
      <p>Commandez votre café préféré en ligne.</p>
      <Link to="/menu">
        <button style={{
          background: '#4b2e2e', color: '#fff', border: 'none',
          padding: '12px 24px', borderRadius: 4, cursor: 'pointer', fontSize: 16
        }}>
          Voir le menu
        </button>
      </Link>
    </div>
  );
}