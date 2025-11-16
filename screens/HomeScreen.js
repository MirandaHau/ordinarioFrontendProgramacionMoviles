// screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  TouchableOpacity, Image, TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { allRecipes } from '../data/mockRecipes';
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setRecipes(allRecipes);
    setFilteredRecipes(allRecipes);
  }, []);

  // Función para filtrar
  const handleSearch = (text) => {
    setSearch(text);
    if (text) {
      const newData = recipes.filter((item) => {
        const itemData = item.titulo ? item.titulo.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredRecipes(newData);
    } else {
      setFilteredRecipes(recipes);
    }
  };

  const renderRecipeCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
    >
      {/* Imagen de la tarjeta */}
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
        <Text style={styles.cardAuthor}>Por: {item.autor}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Image 
          source={require('../assets/chef-hat-logo.png')} 
          style={styles.headerLogo}
        />
        <Text style={styles.title}>Catálogo</Text>
      </View>

      {/* Barra de Búsqueda */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.lightText} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar receta..."
          value={search}
          onChangeText={handleSearch}
        />
      </View>

      <FlatList
        data={filteredRecipes}
        renderItem={renderRecipeCard}
        keyExtractor={(item) => item.id_receta.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>No se encontraron recetas.</Text>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: COLORS.white,
  },
  headerLogo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginRight: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 45,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: COLORS.text,
  },
  listContent: {
    paddingVertical: 15,
    paddingHorizontal: 5,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: COLORS.lightText,
  },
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
    overflow: 'hidden', // Para que la imagen respete el borde redondeado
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
  cardAuthor: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});

export default HomeScreen;