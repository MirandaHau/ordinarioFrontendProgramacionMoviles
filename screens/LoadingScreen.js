// screens/LoadingScreen.js
import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image } from 'react-native';
import { COLORS } from '../constants/colors'; // Importa tus colores

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      {/* Tu logo de chef */}
      <Image 
        source={require('../assets/chef-hat-logo.png')} // Asegúrate que la ruta sea correcta
        style={styles.logo}
      />
      <Text style={styles.appName}>Mi Recetario</Text>
      <ActivityIndicator size="large" color={COLORS.white} style={styles.indicator} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary, // Fondo rojo vino
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 40,
  },
  indicator: {
    marginTop: 20,
  },
});

export default LoadingScreen;