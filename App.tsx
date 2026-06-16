import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryProvider } from './src/app/providers/QueryProvider';
import { AuthProvider } from './src/features/auth/context/AuthContext';
import { AuthStack } from './src/navigation/AuthStack';
import { navigationTheme } from './src/theme/theme';

export default function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <SafeAreaProvider>
          <NavigationContainer theme={navigationTheme}>
            <AuthStack />
          </NavigationContainer>
          <StatusBar style="light" />
        </SafeAreaProvider>
      </AuthProvider>
    </QueryProvider>
  );
}