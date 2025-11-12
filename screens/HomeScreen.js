// screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity
} from 'react-native';
// ¡Importamos los datos falsos!
import { allRecipes } from '../data/mockRecipes';

// Componente de Card (puedes moverlo a components/RecipeCard.js)
const RecipeCard = ({ item }) => (
  <TouchableOpacity style={styles.card}>
    <Text style={styles.cardTitle}>{item.titulo}</Text>
    <Text style={styles.cardDescription}>{item.descripcion}</Text>
    <Text style={styles.cardAuthor}>por: {item.autor}</Text>
  </TouchableOpacity>
);

const HomeScreen = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    // No hay fetch, solo asignamos los datos falsos
    setRecipes(allRecipes);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Catálogo de Recetas</Text>
      <FlatList
        data={recipes}
        renderItem={RecipeCard}
        keyExtractor={(item) => item.id_receta.toString()}
      />
    </SafeAreaView>
  );
};

// ... Pega los estilos de la respuesta anterior aquí ...
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFEFE' },
  title: { fontSize: 28, fontWeight: 'bold', margin: 24, color: '#1A202C' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A202C' },
  cardDescription: { fontSize: 14, color: '#718096', marginTop: 4 },
  cardAuthor: { fontSize: 12, color: '#A0AEC0', marginTop: 8, fontStyle: 'italic' },
});

export default HomeScreen;