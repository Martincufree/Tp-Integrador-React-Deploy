import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'; 
import { fetchCharacters } from '../Services/apiService';
import { toggleFavorite } from '../Store/favoritesSlice'; // La acción para modificar el estado 

const Listado = () => {
  const [personajes, setPersonajes] = useState([]);
  const [filteredPersonajes, setFilteredPersonajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  useEffect(() => {
    const getDatos = async () => {
      try {
        const data = await fetchCharacters();
        setPersonajes(data);
        setFilteredPersonajes(data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    getDatos();
  }, []);

  useEffect(() => {
    const resultados = personajes.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPersonajes(resultados);
  }, [searchTerm, personajes]);

  if (loading) return <p>Cargando...</p>;

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Listado de Personajes</h2>
      <input 
        type="text" 
        placeholder="Buscar por nombre..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '10px', marginBottom: '20px', width: '100%', borderRadius: '5px' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {filteredPersonajes.map((p) => {
          const isFav = favorites.find(f => f.id === p.id);
          return (
            <div key={p.id} style={{ border: '1px solid #444', padding: '15px', borderRadius: '10px', backgroundColor: '#222', color: 'white', textAlign: 'center' }}>
              <img src={p.image} alt={p.name} style={{ width: '100%', borderRadius: '5px' }} />
              <h3 style={{ fontSize: '1.1rem' }}>{p.name}</h3>
              <p>Estado: {p.status}</p>
              
              {/* BOTÓN DE FAVORITOS (Lo que falta) */}
              <button 
                onClick={() => dispatch(toggleFavorite(p))}
                style={{ 
                  marginTop: '10px', 
                  padding: '8px', 
                  width: '100%', 
                  cursor: 'pointer',
                  backgroundColor: isFav ? '#ffc107' : '#555',
                  color: isFav ? 'black' : 'white',
                  border: 'none',
                  borderRadius: '5px'
                }}
              >
                {isFav ? '★ Quitar Favorito' : '☆ Agregar Favorito'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Listado;