import React, { useState, useEffect } from 'react';
import { Asset } from 'expo-asset';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './context/AuthContext';
import { AppNavigator } from './navigation/AppNavigator';
import LoadingScreen from './screens/LoadingScreen';

const loginBg = require('./assets/login-bg.png'); 

export default function App() {
  const [isReady, setIsReady] = useState(false);

  const _cacheResourcesAsync = async () => {
    const images = [loginBg];
    const cacheImages = images.map(image => {
      return Asset.fromModule(image).downloadAsync();
    });
    await Promise.all(cacheImages);
  };

  useEffect(() => {
    const loadAssets = async () => {
      try {
        await _cacheResourcesAsync();
      } catch (e) {
        console.warn(e);
      } finally {
        setIsReady(true);
      }
    };
    loadAssets();
  }, []);

  if (!isReady) {
    return <LoadingScreen />; 
  }

  return (
    <AuthProvider>
      <AppNavigator />
      <StatusBar style="light" />
    </AuthProvider>
  );
}