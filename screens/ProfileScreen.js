// screens/ProfileScreen.js
import React, { useContext } from 'react';
import {
  View, Text, StyleSheet,
  TouchableOpacity, Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

const ProfileScreen = ({ navigation }) => {
  const { logout } = useContext(AuthContext);

  const userName = "Paulo Zenteno";

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Image 
          source={require('../assets/chef-hat-logo.png')} 
          style={styles.headerLogo}
        />
        <Text style={styles.title}>Mi Perfil</Text>
      </View>

      <View style={styles.content}>
        {/* Tarjeta de Perfil */}
        <View style={styles.profileCard}>
          <Ionicons name="person-circle-outline" size={80} color={COLORS.primary} />
          <Text style={styles.profileName}>Chef {userName}</Text>
          <Text style={styles.profileEmail}>{/* user@test.com */}</Text>
        </View>

        {/* Botones de Navegación */}
        <View style={styles.menu}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => navigation.navigate('UserRecipes')}
          >
            <Ionicons name="list-outline" size={24} color={COLORS.primary} />
            <Text style={styles.menuButtonText}>Mis Recetas</Text>
            <Ionicons name="chevron-forward-outline" size={24} color={COLORS.lightText} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuButton, styles.logoutButton]}
            onPress={logout}
          >
            <Ionicons name="log-out-outline" size={24} color={COLORS.danger} />
            <Text style={[styles.menuButtonText, styles.logoutButtonText]}>Cerrar Sesión</Text>
            <View style={{ width: 24 }} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Estilos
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
  content: {
    flex: 1,
    padding: 20,
  },
  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 10,
  },
  profileEmail: {
    fontSize: 16,
    color: COLORS.lightText,
    marginTop: 2,
  },
  menu: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    overflow: 'hidden',
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.secondary,
  },
  menuButtonText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 17,
    color: COLORS.text,
  },
  logoutButton: {
    borderBottomWidth: 0,
  },
  logoutButtonText: {
    color: COLORS.danger,
    fontWeight: '500',
  },
});

export default ProfileScreen;