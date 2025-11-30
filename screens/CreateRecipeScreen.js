import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, StyleSheet,
  TouchableOpacity, Alert, ScrollView, Image,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import DropDownPicker from 'react-native-dropdown-picker';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../constants/api';
import CustomHeader from '../components/CustomHeader'; // <--- 1. IMPORTAR

const UNITS = ['g', 'kg', 'ml', 'L', 'taza(s)', 'cucharada(s)', 'pieza(s)', 'pizca'];
const unitItemsList = UNITS.map(unit => ({ label: unit, value: unit }));

const CreateRecipeScreen = ({ navigation }) => {
  const { userToken } = useContext(AuthContext);

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [selectedIngredientId, setSelectedIngredientId] = useState(null);
  const [tempUnit, setTempUnit] = useState('g');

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

  const openUnitPicker = (id, currentUnit) => {
    setSelectedIngredientId(id);
    setTempUnit(currentUnit);
    setShowPicker(true);
  };

  const confirmPickerSelection = () => {
    if (selectedIngredientId !== null) {
      updateIngredient(selectedIngredientId, 'unit', tempUnit);
    }
    setShowPicker(false);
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
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setImageBase64(`data:image/jpeg;base64,${result.assets[0].base64}`);
    }
  };

  const handleSave = async () => {
    if (!titulo || !ingredients[0].description || !instructions[0]) {
      Alert.alert('Campos incompletos', 'Título, al menos un ingrediente y un paso son obligatorios');
      return;
    }

    setLoading(true);

    const cleanIngredients = ingredients.map(ing => ({
      quantity: ing.quantity,
      unit: ing.unit,
      description: ing.description
    }));

    const recipeData = {
      titulo,
      descripcion,
      image: imageBase64,
      ingredients: cleanIngredients,
      instructions
    };

    try {
      const response = await fetch(`${API_URL}/recipes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userToken}`
        },
        body: JSON.stringify(recipeData)
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('¡Receta Creada!', 'Tu receta se ha guardado exitosamente.', [
          { 
            text: 'OK', 
            onPress: () => {
              setTitulo('');
              setDescripcion('');
              setImageUri(null);
              setImageBase64(null);
              setIngredients([{ id: 1, quantity: '', unit: 'g', description: '' }]);
              setInstructions(['']);
              navigation.navigate('ProfileStack', { screen: 'UserRecipes' });
            }
          }
        ]);
      } else {
        Alert.alert('Error', data.message || 'No se pudo guardar la receta');
      }
    } catch (error) {
      console.log('Error saving recipe:', error);
      Alert.alert('Error', 'Hubo un problema de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* 2. USAR EL COMPONENTE CUSTOM HEADER */}
      <CustomHeader title="Crear Receta" />

      {/* 3. Resto del contenido en su SafeAreaView (Solo lados) */}
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.secondary }} edges={['left', 'right']}>
        
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ... Formulario (igual que antes) ... */}
          
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Información Básica</Text>
            <Text style={styles.label}>Título</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre de la receta"
              placeholderTextColor={COLORS.lightText}
              value={titulo}
              onChangeText={setTitulo}
            />
            <Text style={styles.label}>Descripción</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Cuéntanos un poco sobre este platillo..."
              placeholderTextColor={COLORS.lightText}
              value={descripcion}
              onChangeText={setDescripcion}
              multiline
            />
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Ingredientes</Text>
            {ingredients.map((item, index) => (
              <View key={item.id} style={[styles.ingredientRow, { zIndex: ingredients.length - index }]}>
                <TextInput
                  style={styles.quantityInput}
                  placeholder="Cant."
                  placeholderTextColor={COLORS.lightText}
                  keyboardType="numeric"
                  value={item.quantity}
                  onChangeText={(val) => updateIngredient(item.id, 'quantity', val)}
                />
                <TouchableOpacity 
                    style={styles.unitButton} 
                    onPress={() => openUnitPicker(item.id, item.unit)}
                  >
                    <Text style={styles.unitButtonText}>{item.unit}</Text>
                    <Ionicons name="chevron-down" size={16} color={COLORS.lightText} />
                </TouchableOpacity>
                <TextInput
                  style={styles.descriptionInput}
                  placeholder="Ingrediente"
                  placeholderTextColor={COLORS.lightText}
                  value={item.description}
                  onChangeText={(val) => updateIngredient(item.id, 'description', val)}
                />
                {ingredients.length > 1 && (
                  <TouchableOpacity onPress={() => removeIngredient(item.id)} style={styles.removeButton}>
                    <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
                  </TouchableOpacity>
                )}
              </View>
            ))}
            <TouchableOpacity style={styles.addButton} onPress={addIngredient}>
              <Ionicons name="add-circle" size={20} color={COLORS.primary} />
              <Text style={styles.addButtonText}>Agregar otro ingrediente</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Preparación</Text>
            {instructions.map((step, index) => (
              <View key={index} style={styles.instructionRow}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepNumber}>{index + 1}</Text>
                </View>
                <TextInput
                  style={styles.stepInput}
                  placeholder={`Describe el paso ${index + 1}`}
                  placeholderTextColor={COLORS.lightText}
                  value={step}
                  onChangeText={(text) => updateInstruction(index, text)}
                  multiline
                />
                {instructions.length > 1 && (
                  <TouchableOpacity onPress={() => removeInstruction(index)} style={styles.removeButton}>
                    <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
                  </TouchableOpacity>
                )}
              </View>
            ))}
            <TouchableOpacity style={styles.addButton} onPress={addInstruction}>
              <Ionicons name="add-circle" size={20} color={COLORS.primary} />
              <Text style={styles.addButtonText}>Agregar otro paso</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Foto del Platillo</Text>
            {imageUri ? (
              <View>
                <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                <TouchableOpacity style={styles.changeImageButton} onPress={pickImage}>
                  <Text style={styles.changeImageText}>Cambiar Foto</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.imageUploadBox} onPress={pickImage}>
                <Ionicons name="camera-outline" size={40} color={COLORS.lightText} />
                <Text style={styles.imageUploadText}>Toca para subir foto</Text>
              </TouchableOpacity>
            )}
          </View>
          
          <TouchableOpacity 
            style={[styles.saveButton, loading && { opacity: 0.8 }]} 
            onPress={handleSave}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.primary} />
            ) : (
              <Text style={styles.saveButtonText}>PUBLICAR RECETA</Text>
            )}
          </TouchableOpacity>
        </ScrollView>

        <Modal visible={showPicker} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.pickerWrapper}>
              <View style={styles.pickerHeader}>
                <TouchableOpacity onPress={() => setShowPicker(false)}>
                  <Text style={styles.cancelText}>Cancelar</Text>
                </TouchableOpacity>
                <Text style={styles.pickerTitle}>Selecciona Unidad</Text>
                <TouchableOpacity onPress={confirmPickerSelection}>
                  <Text style={styles.confirmText}>Listo</Text>
                </TouchableOpacity>
              </View>
              <Picker
                selectedValue={tempUnit}
                onValueChange={(itemValue) => setTempUnit(itemValue)}
                style={{ height: 200 }}
                itemStyle={{ color: COLORS.text, fontSize: 16 }}
              >
                {unitItemsList.map(u => (
                  <Picker.Item key={u.value} label={u.label} value={u.value} />
                ))}
              </Picker>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </>
  );
};

// 4. Estilos LIMPIOS (Sin los del header antiguo)
const styles = StyleSheet.create({
  scrollContent: {
    padding: 20,
    paddingBottom: 20, 
    backgroundColor: COLORS.secondary,
  },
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    paddingLeft: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.lightText,
    marginBottom: 6,
    marginLeft: 4,
  },
  input: {
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 15,
    color: COLORS.text,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  quantityInput: {
    backgroundColor: COLORS.secondary,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 5,
    fontSize: 14,
    color: COLORS.text,
    width: '18%',
    height: 45,
    textAlign: 'center',
    marginRight: 5,
  },
  unitButton: {
    width: '30%',
    height: 45,
    backgroundColor: COLORS.secondary,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginRight: 5,
  },
  unitButtonText: {
    fontSize: 14,
    color: COLORS.text,
  },
  descriptionInput: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    color: COLORS.text,
    height: 45,
  },
  removeButton: {
    marginLeft: 8,
    padding: 4,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginTop: 5,
  },
  addButtonText: {
    color: COLORS.primary,
    marginLeft: 8,
    fontWeight: '600',
    fontSize: 15,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  stepNumber: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  stepInput: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: COLORS.text,
    minHeight: 45,
  },
  imageUploadBox: {
    height: 180,
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageUploadText: {
    marginTop: 10,
    color: COLORS.lightText,
    fontWeight: '500',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  changeImageButton: {
    alignItems: 'center',
    marginTop: 10,
  },
  changeImageText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 2,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)', 
  },
  pickerWrapper: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30, 
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    backgroundColor: '#F8F8F8',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  pickerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  confirmText: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  cancelText: {
    fontSize: 16,
    color: COLORS.danger,
  },
});

export default CreateRecipeScreen;