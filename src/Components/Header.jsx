import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux'; // Necesario para leer Redux 

const Header = () => {
  // Traemos la cantidad de favoritos del store global 
  const favoritesCount = useSelector((state) => state.favorites.items.length);

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <Link to="/" style={{ marginRight: '1rem' }}>Inicio</Link>
        <Link to="/listado">Listado</Link>
      </div>
      {/* Esto es lo que te falta en la captura */}
      <div style={{ fontWeight: 'bold' }}>
        ⭐ Favoritos: {favoritesCount}
      </div>
    </nav>
  );
};

export default Header;