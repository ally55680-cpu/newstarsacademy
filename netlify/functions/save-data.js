// netlify/functions/save-data.js
const { getStore } = require('@netlify/blobs');

exports.handler = async (event) => {
  // Solo acepta POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: 'Method Not Allowed'
    };
  }

  try {
    // Parsear el cuerpo de la petición
    const newData = JSON.parse(event.body);
    
    // Obtener el store
    const store = getStore('newstars');
    // Guardar los datos
    await store.set('data', newData);

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
      headers: {
        'Content-Type': 'application/json'
      }
    };
  } catch (error) {
    console.error('Error en save-data:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error al guardar los datos' }),
      headers: {
        'Content-Type': 'application/json'
      }
    };
  }
};