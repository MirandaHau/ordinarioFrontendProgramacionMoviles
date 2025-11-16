// data/mockRecipes.js
export const allRecipes = [
  {
    id_receta: 1,
    titulo: 'Tacos al Pastor',
    descripcion: 'Clásicos tacos mexicanos con carne de cerdo adobada.',
    autor: 'Chef Juan',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=1000&auto=format&fit=crop',
    ingredients: [
      { quantity: '1', unit: 'kg', description: 'Carne de cerdo' },
      { quantity: '3', unit: 'cucharada(s)', description: 'Achiote' },
      { quantity: '1/2', unit: 'taza(s)', description: 'Jugo de piña' },
      { quantity: '1', unit: 'pieza(s)', description: 'Piña en rebanadas' },
    ],
    instructions: [
      'Marinar la carne con el achiote y el jugo de piña por 2 horas.',
      'Cocinar la carne en un sartén o trompo hasta que esté dorada.',
      'Calentar las tortillas.',
      'Servir con piña, cilantro y cebolla.',
    ],
  },
  {
    id_receta: 2,
    titulo: 'Guacamole Tradicional',
    descripcion: 'El acompañamiento perfecto para cualquier platillo.',
    autor: 'Maria S.',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=1000&auto=format&fit=crop',
    ingredients: [
      { quantity: '3', unit: 'pieza(s)', description: 'Aguacates maduros' },
      { quantity: '1', unit: 'pieza(s)', description: 'Jitomate picado' },
      { quantity: '1/2', unit: 'pieza(s)', description: 'Cebolla picada' },
      { quantity: '1', unit: 'pizca', description: 'Sal' },
    ],
    instructions: [
      'Machacar los aguacates en un molcajete o bowl.',
      'Agregar el jitomate y la cebolla picada.',
      'Sazonar con sal y limón al gusto.',
      'Mezclar todo suavemente.',
    ],
  },
];

export const myRecipes = [
   // Puedes copiar la misma estructura de arriba para probar
];