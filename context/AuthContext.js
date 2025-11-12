// context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import { Alert } from 'react-native';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Empezamos cargando

  // --- Usuario de prueba ---
  const MOCK_USER = 'user@test.com';
  const MOCK_PASS = '123456';

  // Simula el login
  const login = async (email, password) => {
    // Simulamos un retraso de red
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === MOCK_USER && password === MOCK_PASS) {
          setUserToken('fake-jwt-token'); // ¡Le damos un token falso!
          resolve();
        } else {
          // Usamos 'reject' para que el .catch() en LoginScreen funcione
          reject(new Error('Credenciales incorrectas (demo)'));
        }
      }, 1000); // 1 segundo de retraso
    });
  };

  // Simula el registro
  const register = async (nombre, email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Usuario registrado (simulado):', nombre, email);
        // Simulamos un registro exitoso y mandamos al login
        Alert.alert(
          'Registro Exitoso (Simulado)',
          '¡Ahora inicia sesión con "user@test.com" y "123456"!'
        );
        resolve();
      }, 1000);
    });
  };

  // El Logout es más simple
  const logout = async () => {
    setIsLoading(true);
    setUserToken(null);
    setIsLoading(false);
  };

  // Simulamos el tiempo de carga inicial
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 500); // Solo espera medio segundo
  }, []);

  return (
    <AuthContext.Provider value={{ login, logout, register, userToken, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};