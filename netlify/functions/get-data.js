// netlify/functions/get-data.js
const { getStore } = require('@netlify/blobs');

exports.handler = async (event) => {
  try {
    // Usamos un nombre fijo para el store
    const store = getStore('newstars');
    // Intentamos obtener los datos
    const data = await store.get('data', { type: 'json' });
    
    if (!data) {
      // Si no hay datos, devolvemos un objeto vacío (el frontend lo interpretará)
      return {
        statusCode: 200,
        body: JSON.stringify({}),
        headers: {
          'Content-Type': 'application/json'
        }
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json'
      }
    };
  } catch (error) {
    console.error('Error en get-data:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error al obtener los datos' }),
      headers: {
        'Content-Type': 'application/json'
      }
    };
  }
};