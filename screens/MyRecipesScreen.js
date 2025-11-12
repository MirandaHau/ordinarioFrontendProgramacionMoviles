// screens/MyRecipesScreen.js
import React, { useState, useEffect, useContext } from 'react';
import {
  View, Text, FlatList, StyleSheet, SafeAreaView,
  TouchableOpacity, Button
} from 'react-native';
// ¡Importamos los datos falsos!
import { myRecipes } from '../data/mockRecipes';
import { AuthContext } from '../context/AuthContext'; // Para el botón de logout

// Reutilizamos el componente de Card (puedes moverlo a components/...)
const RecipeCard = ({ item }) => (
  <TouchableOpacity style={styles.card}>
    <Text style={styles.cardTitle}>{item.titulo}</Text>
    <Text style={styles.cardDescription}>{item.descripcion}</Text>
  </TouchableOpacity>
);

const MyRecipesScreen = () => {
  const [recipes, setRecipes] = useState([]);
  const { logout } = useContext(AuthContext); // Traemos la función de logout

  useEffect(() => {
    // Asignamos los datos falsos
    setRecipes(myRecipes);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mis Recetas</Text>
      <FlatList
        data={recipes}
        renderItem={RecipeCard}
        keyExtractor={(item) => item.id_receta.toString()}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>Aún no has creado recetas.</Text>
        )}
      />
      {/* Botón para cerrar sesión */}
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

// Estilos
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFEFE' },
  title: { fontSize: 28, fontWeight: 'bold', margin: 24, color: '#1A202C' },
  emptyText: { textAlign: 'center', color: '#718096', fontSize: 16 },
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
  logoutButton: {
    backgroundColor: '#EF4444', // Rojo
    borderRadius: 12,
    paddingVertical: 16,
    margin: 24,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MyRecipesScreen;