// data/mockRecipes.js

// Esto simula el endpoint: GET /recetas
export const allRecipes = [
  {
    id_receta: 1,
    titulo: 'Tacos al Pastor (Falsos)',
    descripcion: 'Una deliciosa receta simulada para el catálogo.',
    autor: 'Chef Simulad0',
  },
  {
    id_receta: 2,
    titulo: 'Chilaquiles Verdes',
    descripcion: 'Perfectos para un desayuno de prueba.',
    autor: 'Maestro de Mocking',
  },
];

// Esto simula el endpoint: GET /recetas/mis-recetas
export const myRecipes = [
  {
    id_receta: 3,
    titulo: 'Mi Receta Secreta',
    descripcion: 'Esta receta solo la puedo ver yo.',
  },
];