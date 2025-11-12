// App.js
import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppNavigator } from './navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    // 1. El AuthProvider envuelve todo para que todas
    // las pantallas sepan si el usuario está logueado.
    <AuthProvider>
      
      {/* 2. El AppNavigator decide qué pantalla mostrar */}
      <AppNavigator />
      
      <StatusBar style="auto" />
    </AuthProvider>
  );
}