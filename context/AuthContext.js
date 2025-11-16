// context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import { Alert } from 'react-native';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true); 

  // --- Usuario de prueba ---
  const MOCK_USER = 'user@test.com';
  const MOCK_PASS = '123456';

  const login = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === MOCK_USER && password === MOCK_PASS) {
          setUserToken('fake-jwt-token'); 
          resolve();
        } else {
          reject(new Error('Credenciales incorrectas (demo)'));
        }
      }, 1000); 
    });
  };

  const register = async (nombre, email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Usuario registrado (simulado):', nombre, email);
        Alert.alert(
          'Registro Exitoso (Simulado)',
          '¡Ahora inicia sesión con "user@test.com" y "123456"!'
        );
        resolve();
      }, 1000);
    });
  };

  const logout = async () => {
    setIsLoading(true);
    setUserToken(null);
    setIsLoading(false);
  };

  // Ajustado: Simulamos una carga más larga para que el logo se vea
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1500); // 1.5 segundos para que se vea el logo
  }, []);

  return (
    <AuthContext.Provider value={{ login, logout, register, userToken, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};