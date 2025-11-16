// screens/RecipeDetailScreen.js
import React from 'react';
import {
  View, Text, StyleSheet, Image, ScrollView, TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

const RecipeDetailScreen = ({ route, navigation }) => {
  // Recibimos la receta a través de los parámetros de navegación
  const { recipe } = route.params;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>Detalle</Text>
        <View style={{ width: 28 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {recipe.image ? (
          <Image source={{ uri: recipe.image }} style={styles.image} />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="restaurant" size={60} color={COLORS.lightText} />
          </View>
        )}

        <Text style={styles.title}>{recipe.titulo}</Text>
        <Text style={styles.author}>Por: {recipe.autor}</Text>
        <Text style={styles.description}>{recipe.descripcion}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Ingredientes</Text>
        <View style={styles.ingredientsContainer}>
          {recipe.ingredients && recipe.ingredients.map((ing, index) => (
            <View key={index} style={styles.ingredientRow}>
              <Ionicons name="ellipse" size={8} color={COLORS.primary} style={styles.bullet} />
              <Text style={styles.ingredientText}>
                <Text style={styles.boldText}>{ing.quantity} {ing.unit}</Text> de {ing.description}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Instrucciones</Text>
        <View style={styles.instructionsContainer}>
          {recipe.instructions && recipe.instructions.map((step, index) => (
            <View key={index} style={styles.instructionRow}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
              </View>
              <Text style={styles.instructionText}>{step}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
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
  scrollContent: {
    paddingBottom: 40,
  },
  image: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: 250,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 20,
    marginHorizontal: 20,
  },
  author: {
    fontSize: 14,
    color: COLORS.lightText,
    marginHorizontal: 20,
    marginBottom: 10,
    fontStyle: 'italic',
  },
  description: {
    fontSize: 16,
    color: COLORS.text,
    marginHorizontal: 20,
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 20,
    marginHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginHorizontal: 20,
    marginBottom: 15,
  },
  ingredientsContainer: {
    marginHorizontal: 20,
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bullet: {
    marginRight: 10,
    marginTop: 2,
  },
  ingredientText: {
    fontSize: 16,
    color: COLORS.text,
    flex: 1,
  },
  boldText: {
    fontWeight: 'bold',
  },
  instructionsContainer: {
    marginHorizontal: 20,
  },
  instructionRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumber: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  instructionText: {
    fontSize: 16,
    color: COLORS.text,
    flex: 1,
    lineHeight: 24,
    marginTop: 2,
  },
});

export default RecipeDetailScreen;