import { useState, useEffect } from 'react';
import { fetchCharacters } from '../Services/apiService';

const Listado = () => {
  const [personajes, setPersonajes] = useState([]);
  const [filteredPersonajes, setFilteredPersonajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState(''); // Filtro por estado

  // Carga inicial de datos
  useEffect(() => {
    const getDatos = async () => {
      try {
        const data = await fetchCharacters();
        setPersonajes(data);
        setFilteredPersonajes(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getDatos();
  }, []); // Se ejecuta solo una vez al montar 

  // Ejercicio 3: Efecto para filtrar cuando cambian los inputs
  useEffect(() => {
    const resultados = personajes.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (statusFilter === '' || p.status === statusFilter)
    );
    setFilteredPersonajes(resultados);
    
    // Documentación: Se incluyen searchTerm y statusFilter porque son los valores
    // que determinan qué elementos deben mostrarse en tiempo real. 
  }, [searchTerm, statusFilter, personajes]); 

  if (loading) return <p>Actualizando información...</p>; // Estado visual de actualización 

  return (
    <div>
      <h2>Listado de Personajes</h2>
      
      {/* Buscador y Filtros  */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Buscar por nombre..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', flex: 1 }}
        />
        
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '8px' }}>
          <option value="">Todos los estados</option>
          <option value="Alive">Vivo</option>
          <option value="Dead">Muerto</option>
          <option value="unknown">Desconocido</option>
        </select>
      </div>

      {/* Renderizado de la lista filtrada  */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {filteredPersonajes.length > 0 ? (
          filteredPersonajes.map((p) => (
            <div key={p.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
              <img src={p.image} alt={p.name} style={{ width: '100%', borderRadius: '4px' }} />
              <h3>{p.name}</h3>
              <p>Estado: {p.status}</p>
            </div>
          ))
        ) : (
          <p>No se encontraron personajes que coincidan.</p> // Manejo de lista vacía 
        )}
      </div>
    </div>
  );
};

export default Listado;