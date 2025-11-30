// components/CustomHeader.js
import React from 'react';
import { View, Text, Image, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

const CustomHeader = ({ title, children, navigation, showBack }) => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      {/* 1. Área Segura SUPERIOR (Color Vino) */}
      <SafeAreaView style={{ flex: 0, backgroundColor: COLORS.primary }} edges={['top']} />

      {/* 2. Contenedor Principal del Header */}
      <View style={styles.headerContainer}>
        <View style={styles.headerTopRow}>
          
          {showBack ? (
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 10 }}>
              <Ionicons name="arrow-back" size={28} color={COLORS.white} />
            </TouchableOpacity>
          ) : (
            <Image 
              source={require('../assets/chef-hat-logo.png')} 
              style={styles.headerLogo}
            />
          )}

          <Text style={styles.headerTitle}>{title}</Text>
        </View>

        {/* Espacio para contenido extra (como la barra de búsqueda en Home) */}
        {children && <View style={styles.childrenContainer}>{children}</View>}
      </View>
    </>
  );
};

// Estilos copiados y adaptados de tu CreateRecipeScreen
const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 100,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginRight: 10,
    tintColor: COLORS.white,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  childrenContainer: {
    marginTop: 10,
  }
});

export default CustomHeader;