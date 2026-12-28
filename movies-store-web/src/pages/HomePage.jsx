// src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/hooks/useAuth';
import './HomePage.css';

const HomePage = () => {
  const { user, isAdmin } = useAuth();
  const displayName = user?.userName || user?.email;

  return (
    <div className="home-page">
      <h2>Bienvenido{displayName ? `, ${displayName}` : ''}</h2>
      <p className="home-page-text">Muy pronto encontrarás aquí el catálogo de películas y series.</p>
      {isAdmin && (
        <Link to="/admin/users" className="home-page-link">
          Administrar cuentas de usuario
        </Link>
      )}
    </div>
  );
};

export default HomePage;
