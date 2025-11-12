// navigation/AppNavigator.js
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Para los íconos
import { ActivityIndicator, View } from 'react-native';

import { AuthContext } from '../context/AuthContext';

// Importa TODAS tus pantallas
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import CreateRecipeScreen from '../screens/CreateRecipeScreen';
import MyRecipesScreen from '../screens/MyRecipesScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Stack para el flujo de autenticación (cuando NO estás logueado)
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

// Tabs para la app principal (cuando SÍ estás logueado)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#34D399', // Color menta
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Create') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'MyRecipes') {
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Catálogo' }} />
      <Tab.Screen name="Create" component={CreateRecipeScreen} options={{ title: 'Crear' }} />
      <Tab.Screen name="MyRecipes" component={MyRecipesScreen} options={{ title: 'Mis Recetas' }} />
    </Tab.Navigator>
  );
}

// Este es el navegador principal
export const AppNavigator = () => {
  const { userToken, isLoading } = useContext(AuthContext);

  if (isLoading) {
    // Pantalla de carga mientras el AuthContext simulado "carga"
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#34D399" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {/* Aquí está la magia:
        Si hay un 'userToken' (aunque sea falso), muestra la app (MainTabs).
        Si no, muestra la pantalla de Login (AuthStack).
      */}
      {userToken !== null ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
};