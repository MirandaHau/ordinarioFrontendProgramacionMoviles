import React from 'react';
import {
  View, Text, StyleSheet, Image, ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

// 1. Importamos el header reutilizable
import CustomHeader from '../components/CustomHeader';

const RecipeDetailScreen = ({ route, navigation }) => {
  const { recipe } = route.params;

  return (
    <>
      {/* 2. Usamos CustomHeader con showBack={true} para mostrar la flecha */}
      <CustomHeader title="Detalle de Receta" showBack={true} navigation={navigation} />

      {/* 3. Cuerpo con fondo gris */}
      <SafeAreaView style={styles.container} edges={['left', 'right']}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          
          {/* Imagen Principal (Estilo Tarjeta) */}
          <View style={styles.imageCard}>
            {recipe.image ? (
              <Image source={{ uri: recipe.image }} style={styles.image} />
            ) : (
              <View style={styles.placeholderImage}>
                <Ionicons name="restaurant" size={60} color={COLORS.lightText} />
              </View>
            )}
          </View>

          {/* Tarjeta de Información General */}
          <View style={styles.sectionCard}>
            <Text style={styles.title}>{recipe.titulo}</Text>
            
            <View style={styles.authorRow}>
              <Ionicons name="person-circle" size={20} color={COLORS.primary} />
              <Text style={styles.author}>Por: {recipe.autor || 'Chef Anónimo'}</Text>
            </View>

            <View style={styles.divider} />
            
            <Text style={styles.descriptionLabel}>Descripción</Text>
            <Text style={styles.description}>{recipe.descripcion}</Text>
          </View>

          {/* Tarjeta de Ingredientes */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Ingredientes</Text>
            {recipe.ingredients && recipe.ingredients.map((ing, index) => (
              <View key={index} style={styles.ingredientRow}>
                <View style={styles.bulletPoint} />
                <Text style={styles.ingredientText}>
                  <Text style={styles.boldText}>{ing.quantity} {ing.unit}</Text> {ing.description}
                </Text>
              </View>
            ))}
          </View>

          {/* Tarjeta de Instrucciones */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Preparación</Text>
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
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  // Estilo para la imagen redondeada
  imageCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
    overflow: 'hidden', // Para recortar la imagen en las esquinas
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
  // Estilo para las tarjetas de contenido (igual que en Crear Receta)
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  author: {
    fontSize: 15,
    color: COLORS.lightText,
    marginLeft: 6,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 15,
  },
  descriptionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    paddingLeft: 10,
  },
  // Estilos de Ingredientes
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 4,
  },
  bulletPoint: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginRight: 12,
    marginTop: 2,
  },
  ingredientText: {
    fontSize: 16,
    color: COLORS.text,
    flex: 1,
  },
  boldText: {
    fontWeight: '700',
    color: COLORS.text,
  },
  // Estilos de Instrucciones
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
    marginTop: -2, // Alineación visual con el texto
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
  },
});

export default RecipeDetailScreen;