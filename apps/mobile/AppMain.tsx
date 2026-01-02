import React from 'react';
import { AppNavigator } from './src/navigation/AppNavigator';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { ActivityIndicator, View } from 'react-native';
import { FavoritesProvider } from './src/context/FavoritesContext';
import { ViewModeProvider } from './src/context/ViewModeContext';

export default function App() {
  const [fontsLoaded] = useFonts({
    'Inter': Inter_400Regular,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ViewModeProvider>
      <FavoritesProvider>
        <AppNavigator />
      </FavoritesProvider>
    </ViewModeProvider>
  );
}
