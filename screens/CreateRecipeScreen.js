// screens/CreateRecipeScreen.js
import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, SafeAreaView,
  TouchableOpacity, Alert, ScrollView
} from 'react-native';

const CreateRecipeScreen = () => {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [ingredientes, setIngredientes] = useState('');
  const [instrucciones, setInstrucciones] = useState('');

  const handleSave = () => {
    if (!titulo || !ingredientes || !instrucciones) {
      Alert.alert('Error', 'Título, ingredientes e instrucciones son obligatorios');
      return;
    }
    // Simulación de éxito
    Alert.alert('¡Éxito! (Simulado)', 'Tu receta ha sido guardada');
    // Limpiamos el formulario
    setTitulo('');
    setDescripcion('');
    setIngredientes('');
    setInstrucciones('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>Crear Nueva Receta</Text>
        
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: Tacos al Pastor"
          value={titulo}
          onChangeText={setTitulo}
        />
        
        <Text style={styles.label}>Descripción Corta</Text>
        <TextInput
          style={styles.input}
          placeholder="Una breve descripción de tu receta"
          value={descripcion}
          onChangeText={setDescripcion}
        />
        
        <Text style={styles.label}>Ingredientes</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="- 1kg de carne..."
          value={ingredientes}
          onChangeText={setIngredientes}
          multiline
        />
        
        <Text style={styles.label}>Instrucciones</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="1. Marinar la carne..."
          value={instrucciones}
          onChangeText={setInstrucciones}
          multiline
        />
        
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Guardar Receta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

// Estilos
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFEFE' },
  title: { fontSize: 28, fontWeight: 'bold', margin: 24, color: '#1A202C' },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginLeft: 24,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    color: '#1A202C',
    marginHorizontal: 24,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top', // Para que el texto empiece arriba
  },
  button: {
    backgroundColor: '#34D399', // Verde menta
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    margin: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CreateRecipeScreen;