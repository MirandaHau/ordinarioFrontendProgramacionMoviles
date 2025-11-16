// navigation/AppNavigator.js
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

import { AuthContext } from '../context/AuthContext';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import LoadingScreen from '../screens/LoadingScreen';

// Pantallas del HomeStack
import HomeScreen from '../screens/HomeScreen';
import RecipeDetailScreen from '../screens/RecipeDetailScreen';

// Pantalla de Crear (no necesita Stack)
import CreateRecipeScreen from '../screens/CreateRecipeScreen';

// Pantallas del ProfileStack
import ProfileScreen from '../screens/ProfileScreen';     // ¡Importar!
import UserRecipesScreen from '../screens/UserRecipesScreen'; // ¡Importar!


const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// --- 1. Stack para la pestaña Home (Catálogo -> Detalle) ---
const HomeStack = createStackNavigator();
function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Catalog" component={HomeScreen} />
      <HomeStack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </HomeStack.Navigator>
  );
}

// --- 2. Stack para la pestaña Perfil (Perfil -> Mis Recetas) ---
const ProfileStack = createStackNavigator();
function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="Profile" component={ProfileScreen} />
      <ProfileStack.Screen name="UserRecipes" component={UserRecipesScreen} />
      {/* Si quieres que "Mis Recetas" pueda abrir el detalle, se agrega aquí */}
      <ProfileStack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </ProfileStack.Navigator>
  );
}

// --- 3. Stack de Autenticación ---
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

// --- 4. Navegación Principal de Pestañas ---
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.lightText,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.secondary,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'HomeStack') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Create') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'ProfileStack') { // ¡CAMBIO!
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen 
        name="HomeStack" 
        component={HomeStackNavigator} 
        options={{ title: 'Catálogo' }} 
      />
      <Tab.Screen 
        name="Create" 
        component={CreateRecipeScreen} 
        options={{ title: 'Crear' }} 
      />
      <Tab.Screen 
        name="ProfileStack" // ¡CAMBIO! Usamos el nuevo Stack
        component={ProfileStackNavigator} // ¡CAMBIO!
        options={{ title: 'Mi Perfil' }} 
      />
    </Tab.Navigator>
  );
}

export const AppNavigator = () => {
  const { userToken, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {userToken !== null ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
};