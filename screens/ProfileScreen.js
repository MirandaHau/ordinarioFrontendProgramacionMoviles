// screens/ProfileScreen.js
import React, { useContext } from 'react';
import {
  View, Text, StyleSheet,
  TouchableOpacity, Image, ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

// 1. Importamos el componente reutilizable
import CustomHeader from '../components/CustomHeader';

const ProfileScreen = ({ navigation }) => {
  const { logout, userInfo } = useContext(AuthContext);

  return (
    <>
      {/* 2. Usamos el CustomHeader */}
      <CustomHeader title="Mi Perfil" />

      {/* 3. Cuerpo con SafeArea solo a los lados */}
      <SafeAreaView style={styles.container} edges={['left', 'right']}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          {/* Tarjeta de Usuario */}
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <Ionicons name="person" size={60} color={COLORS.white} />
            </View>
            
            <Text style={styles.profileName}>
              Chef {userInfo?.nombre || "Usuario"}
            </Text>
            <Text style={styles.profileEmail}>
              {userInfo?.email || "Cargando..."}
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Mi Cuenta</Text>

          {/* Menú de Opciones */}
          <View style={styles.menuContainer}>
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => navigation.navigate('UserRecipes')}
            >
              <View style={[styles.iconBox, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="book" size={22} color={COLORS.success} />
              </View>
              <Text style={styles.menuText}>Mis Recetas</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.lightText} />
            </TouchableOpacity>

            {/* Puedes agregar más opciones aquí en el futuro, como "Editar Perfil" */}
            
            <View style={styles.divider} />

            <TouchableOpacity 
              style={styles.menuItem}
              onPress={logout}
            >
              <View style={[styles.iconBox, { backgroundColor: '#FFEBEE' }]}>
                <Ionicons name="log-out" size={22} color={COLORS.danger} />
              </View>
              <Text style={[styles.menuText, { color: COLORS.danger }]}>Cerrar Sesión</Text>
            </TouchableOpacity>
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
  },
  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary, // Círculo Vino
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 16,
    color: COLORS.lightText,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 15,
    marginLeft: 5,
  },
  menuContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 20,
  },
});

export default ProfileScreen;