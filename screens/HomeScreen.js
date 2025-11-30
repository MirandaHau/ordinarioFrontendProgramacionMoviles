import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  TouchableOpacity, Image, TextInput, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { API_URL } from '../constants/api';

// 1. Importamos el componente reutilizable
import CustomHeader from '../components/CustomHeader';

const HomeScreen = ({ navigation }) => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      fetchRecipes();
    }, [])
  );

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/recipes`);
      const data = await response.json();

      if (response.ok) {
        setRecipes(data);
        if (search) {
          handleSearch(search, data);
        } else {
          setFilteredRecipes(data);
        }
      } else {
        console.log("Error obteniendo recetas:", data.message);
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (text, currentData = recipes) => {
    setSearch(text);
    if (text) {
      const newData = currentData.filter((item) => {
        const itemData = item.titulo ? item.titulo.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredRecipes(newData);
    } else {
      setFilteredRecipes(currentData);
    }
  };

  const renderRecipeCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
      activeOpacity={0.8}
    >
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.cardImage} />
      ) : (
        <View style={styles.cardPlaceholder}>
          <Ionicons name="restaurant" size={40} color={COLORS.lightText} />
        </View>
      )}
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle} numberOfLines={1}>{item.titulo}</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.lightText} />
        </View>
        
        <Text style={styles.cardDescription} numberOfLines={2}>{item.descripcion}</Text>
        
        <View style={styles.authorRow}>
          <Ionicons name="person-circle-outline" size={16} color={COLORS.primary} />
          <Text style={styles.cardAuthor}> {item.autor || 'Chef Anónimo'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    // 2. Estructura Limpia
    <>
      {/* Usamos el CustomHeader y le metemos la barra de búsqueda dentro */}
      <CustomHeader title="Catálogo">
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={20} color={COLORS.lightText} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="¿Qué se te antoja hoy?"
            placeholderTextColor={COLORS.lightText}
            value={search}
            onChangeText={(text) => handleSearch(text)}
          />
        </View>
      </CustomHeader>

      {/* Cuerpo Gris */}
      <SafeAreaView style={styles.bodyContainer} edges={['left', 'right']}>
        {loading && recipes.length === 0 ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Preparando cocina...</Text>
          </View>
        ) : (
          <FlatList
            data={filteredRecipes}
            renderItem={renderRecipeCard}
            keyExtractor={(item) => item._id.toString()} 
            contentContainerStyle={styles.listContent}
            refreshing={loading}
            onRefresh={fetchRecipes}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <Ionicons name="book-outline" size={60} color={COLORS.lightText} />
                <Text style={styles.emptyText}>No hay recetas aún.</Text>
              </View>
            )}
          />
        )}
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  // Ya NO necesitamos headerContainer, headerTopRow, headerLogo, headerTitle, safeArea
  
  bodyContainer: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  // Estilos exclusivos del Home (Search)
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white, // Barra blanca
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 45,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: COLORS.text,
    fontSize: 16,
  },
  // Estilos de la lista y tarjetas (se mantienen igual)
  listContent: {
    padding: 20,
    paddingTop: 25,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  cardPlaceholder: {
    width: '100%',
    height: 180,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
    marginRight: 10,
  },
  cardDescription: {
    fontSize: 14,
    color: COLORS.lightText,
    marginBottom: 12,
    lineHeight: 20,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardAuthor: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: COLORS.lightText,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
    opacity: 0.5,
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: COLORS.lightText,
  },
});

export default HomeScreen;