import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet,
  TouchableOpacity, Alert, ScrollView, Image,
} from 'react-native';
import { SafeAreaView as SafeViewEdges } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import DropDownPicker from 'react-native-dropdown-picker';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

const UNITS = ['g', 'kg', 'ml', 'L', 'taza(s)', 'cucharada(s)', 'pieza(s)', 'pizca'];
const unitItemsList = UNITS.map(unit => ({ label: unit, value: unit }));

const CreateRecipeScreen = () => {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imageUri, setImageUri] = useState(null);

  const [ingredients, setIngredients] = useState([
    { id: 1, quantity: '', unit: 'g', description: '' },
  ]);
  const [instructions, setInstructions] = useState(['']);

  const [openIngredientId, setOpenIngredientId] = useState(null);
  const [unitItems, setUnitItems] = useState(unitItemsList);
  
  const addIngredient = () => {
    setIngredients([
      ...ingredients,
      { id: Date.now(), quantity: '', unit: 'g', description: '' }
    ]);
  };

  const updateIngredient = (id, field, value) => {
    setIngredients(
      ingredients.map(ing =>
        ing.id === id ? { ...ing, [field]: value } : ing
      )
    );
  };

  const removeIngredient = (id) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter(ing => ing.id !== id));
    } else {
      Alert.alert('Espera', 'Debes tener al menos un ingrediente');
    }
  };

  const addInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const updateInstruction = (index, text) => {
    const newInstructions = [...instructions];
    newInstructions[index] = text;
    setInstructions(newInstructions);
  };

  const removeInstruction = (index) => {
    if (instructions.length > 1) {
      setInstructions(instructions.filter((_, i) => i !== index));
    } else {
      Alert.alert('Espera', 'Debes tener al menos un paso');
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permisos necesarios', 'Necesitamos acceso a tu galería para subir fotos.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!titulo || !ingredients[0].description || !instructions[0]) {
      Alert.alert('Error', 'Título, al menos un ingrediente y un paso son obligatorios');
      return;
    }
    console.log('--- RECETA A GUARDAR (SIMULADO) ---');
    console.log('Ingredientes:', ingredients);
    Alert.alert('¡Éxito! (Simulado)', 'Tu receta ha sido guardada.');
    setTitulo('');
    setDescripcion('');
    setImageUri(null);
    setIngredients([{ id: 1, quantity: '', unit: 'g', description: '' }]);
    setInstructions(['']);
  };

  return (
    <SafeViewEdges style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Image 
          source={require('../assets/chef-hat-logo.png')} 
          style={styles.headerLogo}
        />
        <Text style={styles.title}>Crear Nueva Receta</Text>
      </View>
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Nombre de la receta"
          placeholderTextColor={COLORS.lightText}
          value={titulo}
          onChangeText={setTitulo}
        />
        
        <Text style={styles.label}>Descripción Corta</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Una breve descripción de tu receta"
          placeholderTextColor={COLORS.lightText}
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
        />

        <Text style={styles.label}>Ingredientes</Text>
        {ingredients.map((item, index) => (
          <View 
            key={item.id} 
            style={[
              styles.ingredientRow, 
              { zIndex: ingredients.length - index }
            ]}
          >
            <TextInput
              style={styles.quantityInput}
              placeholder="Cant."
              placeholderTextColor={COLORS.lightText}
              keyboardType="numeric"
              value={item.quantity}
              onChangeText={(val) => updateIngredient(item.id, 'quantity', val)}
            />
            
            <DropDownPicker
              open={openIngredientId === item.id}
              setOpen={() => setOpenIngredientId(openIngredientId === item.id ? null : item.id)}
              value={item.unit}
              items={unitItems}
              setItems={setUnitItems}
              onSelectItem={(selectedItem) => {
                updateIngredient(item.id, 'unit', selectedItem.value);
              }}
              style={styles.picker}
              containerStyle={styles.pickerContainer}
              dropDownContainerStyle={styles.dropDownContainer}
              placeholder="Unidad"
              listMode="SCROLLVIEW"
            />
            
            <TextInput
              style={styles.descriptionInput}
              placeholder="Ingrediente"
              placeholderTextColor={COLORS.lightText}
              value={item.description}
              onChangeText={(val) => updateIngredient(item.id, 'description', val)}
            />
            {ingredients.length > 1 && (
              <TouchableOpacity onPress={() => removeIngredient(item.id)} style={styles.removeButton}>
                <Ionicons name="close-circle" size={24} color={COLORS.danger} />
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity style={styles.addButton} onPress={addIngredient}>
          <Ionicons name="add" size={20} color={COLORS.primary} />
          <Text style={styles.addButtonText}>Añadir Ingrediente</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Instrucciones</Text>
        {instructions.map((step, index) => (
          <View key={index} style={styles.instructionRow}>
            <Text style={styles.stepNumber}>{index + 1}.</Text>
            <TextInput
              style={styles.stepInput}
              placeholder="Describe este paso"
              placeholderTextColor={COLORS.lightText}
              value={step}
              onChangeText={(text) => updateInstruction(index, text)}
              multiline
            />
            {instructions.length > 1 && (
              <TouchableOpacity onPress={() => removeInstruction(index)} style={styles.removeButton}>
                <Ionicons name="close-circle" size={24} color={COLORS.danger} />
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity style={styles.addButton} onPress={addInstruction}>
          <Ionicons name="add" size={20} color={COLORS.primary} />
          <Text style={styles.addButtonText}>Añadir Paso</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Imagen de la Receta</Text>
        <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
          <Ionicons name="image-outline" size={24} color={COLORS.primary} />
          <Text style={styles.imageButtonText}>Seleccionar de la Galería</Text>
        </TouchableOpacity>
        {imageUri && (
          <Image source={{ uri: imageUri }} style={styles.imagePreview} />
        )}
        
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Guardar Receta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeViewEdges>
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
    borderBottomWidth: 1,
    borderBottomColor: COLORS.secondary,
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
  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.text,
    marginBottom: 10,
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: COLORS.secondary,
    paddingTop: 15,
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  quantityInput: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 5,
    fontSize: 14,
    color: COLORS.text,
    width: '20%',
    height: 45,
    textAlign: 'center',
  },
  pickerContainer: {
    width: '35%',
    marginHorizontal: 5,
  },
  picker: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: 10,
    height: 45,
  },
  dropDownContainer: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  descriptionInput: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    color: COLORS.text,
    height: 45,
  },
  removeButton: {
    marginLeft: 5,
    padding: 5,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  addButtonText: {
    color: COLORS.primary,
    marginLeft: 5,
    fontWeight: '500',
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginRight: 8,
    marginTop: 12,
  },
  stepInput: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    color: COLORS.text,
  },
  imageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    padding: 15,
    marginTop: 10,
  },
  imageButtonText: {
    color: COLORS.primary,
    marginLeft: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: 20,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
  },
});

export default CreateRecipeScreen;
