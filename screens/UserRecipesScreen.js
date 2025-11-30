import React, { useState, useContext, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  TouchableOpacity, Image, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../constants/colors';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../constants/api';

// 1. Importamos el header reutilizable
import CustomHeader from '../components/CustomHeader';

const UserRecipesScreen = ({ navigation }) => {
  const { userToken } = useContext(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      fetchMyRecipes();
    }, [])
  );

  const fetchMyRecipes = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/recipes/my-recipes`, {
        headers: {
          'Authorization': `Bearer ${userToken}`
        }
      });
      
      const data = await response.json();

      if (response.ok) {
        setRecipes(data);
      } else {
        console.log("Error obteniendo mis recetas:", data.message);
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    } finally {
      setLoading(false);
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
          <Ionicons name="create-outline" size={20} color={COLORS.primary} />
        </View>
        <Text style={styles.cardDescription} numberOfLines={2}>{item.descripcion}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      {/* 2. Implementamos CustomHeader con el subtítulo como hijo */}
      <CustomHeader title="Mis Recetas" showBack={true} navigation={navigation}>
      </CustomHeader>
      
      {/* 3. Cuerpo con SafeArea lateral */}
      <SafeAreaView style={styles.bodyContainer} edges={['left', 'right']}>
        {loading && recipes.length === 0 ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        ) : (
          <FlatList
            data={recipes}
            renderItem={renderRecipeCard}
            keyExtractor={(item) => item._id.toString()}
            contentContainerStyle={styles.listContent}
            refreshing={loading}
            onRefresh={fetchMyRecipes}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <Ionicons name="document-text-outline" size={60} color={COLORS.lightText} />
                <Text style={styles.emptyText}>Aún no has creado recetas.</Text>
                <TouchableOpacity 
                  style={styles.createButton}
                  onPress={() => navigation.navigate('Create')}
                >
                  <Text style={styles.createButtonText}>Crear mi primera receta</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  
  bodyContainer: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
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
    height: 160,
    resizeMode: 'cover',
  },
  cardPlaceholder: {
    width: '100%',
    height: 160,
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
    lineHeight: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 80,
    opacity: 0.7,
  },
  emptyText: {
    marginTop: 15,
    fontSize: 16,
    color: COLORS.lightText,
    marginBottom: 20,
  },
  createButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: COLORS.primary,
    borderRadius: 25,
  },
  createButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
});

export default UserRecipesScreen;