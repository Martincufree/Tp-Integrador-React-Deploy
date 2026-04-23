// src/Services/apiService.js
const BASE_URL = 'https://rickandmortyapi.com/api';

export const fetchCharacters = async () => {
  try {
    const response = await fetch(`${BASE_URL}/character`);
    
    // Verificamos si la respuesta es correcta (Ejercicio 2)
    if (!response.ok) {
      throw new Error('Error al obtener los datos de la API');
    }
    
    const data = await response.json();
    return data.results; // Retornamos la lista de personajes
  } catch (error) {
    // Propagamos el error para manejarlo en el componente (Ejercicio 2)
    throw error;
  }
};