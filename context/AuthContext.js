// context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { API_URL } from '../constants/api'; // <--- Importa tu URL

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [userInfo, setUserInfo] = useState(null); // Para guardar nombre/id del usuario
  const [isLoading, setIsLoading] = useState(true); 

  // --- LOGIN REAL ---
  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // Login exitoso
        setUserToken(data.token);
        setUserInfo(data.user);
        console.log('Login exitoso:', data.user);
      } else {
        // Error del servidor (ej. contraseña mal)
        throw new Error(data.message || 'Error al iniciar sesión');
      }
    } catch (error) {
      console.log('Error login:', error);
      Alert.alert('Error', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // --- REGISTER REAL ---
  const register = async (nombre, email, password) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Éxito', 'Cuenta creada. Ahora inicia sesión.');
        return true; // Para saber que fue exitoso y navegar
      } else {
        throw new Error(data.message || 'Error al registrarse');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    setUserToken(null);
    setUserInfo(null);
    setIsLoading(false);
  };

  // Verificación inicial (Simulada por ahora, luego usaremos AsyncStorage para persistencia)
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3500);
  }, []);

  return (
    <AuthContext.Provider value={{ login, logout, register, userToken, userInfo, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};