// screens/UserRecipesScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  TouchableOpacity, Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { myRecipes } from '../data/mockRecipes'; // Asegúrate que tu mockRecipes tenga recetas aquí
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

// Esta es la misma Card de HomeScreen, la reusamos
const RecipeCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    {item.image ? (
      <Image source={{ uri: item.image }} style={styles.cardImage} />
    ) : (
      <View style={styles.cardPlaceholder}>
        <Ionicons name="restaurant" size={40} color={COLORS.lightText} />
      </View>
    )}
    <View style={styles.cardContent}>
      <Text style={styles.cardTitle}>{item.titulo}</Text>
      <Text style={styles.cardDescription} numberOfLines={2}>{item.descripcion}</Text>
    </View>
  </TouchableOpacity>
);

const UserRecipesScreen = ({ navigation }) => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    setRecipes(myRecipes); // Usamos las recetas del usuario
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Encabezado con botón de Volver */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mis Recetas</Text>
        <View style={{ width: 28 }} />
      </View>
      
      <FlatList
        data={recipes}
        renderItem={({ item }) => (
          <RecipeCard
            item={item}
            // Navegamos al mismo Detalle de Receta que usa el Catálogo
            onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
          />
        )}
        keyExtractor={(item) => item.id_receta.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>Aún no has creado recetas.</Text>
        )}
      />
    </SafeAreaView>
  );
};

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: COLORS.white,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  listContent: {
    paddingVertical: 15,
    paddingHorizontal: 5,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.lightText,
    fontSize: 16,
    marginTop: 30,
    paddingHorizontal: 20,
  },
  // Estilos de la Card (copiados de HomeScreen)
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    marginHorizontal: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  cardPlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    padding: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: COLORS.lightText,
    marginBottom: 10,
  },
});

export default UserRecipesScreen;