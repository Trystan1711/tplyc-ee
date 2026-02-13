import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen 
          name="index" 
          options={{ 
            headerShown: false,
            title: 'LyceeApp'
          }} 
        />
        <Stack.Screen 
          name="lycees-creteil" 
          options={{ 
            title: 'Lycées de Créteil',
            headerShown: false
          }} 
        />
        <Stack.Screen 
          name="lycees-prives-paris" 
          options={{ 
            title: 'Lycées Privés',
            headerShown: false
          }} 
        />
        <Stack.Screen 
          name="types-lycees" 
          options={{ 
            title: 'Types de Lycées',
            headerShown: false
          }} 
        />
        <Stack.Screen 
          name="mails-versailles" 
          options={{ 
            title: 'Mails Versailles',
            headerShown: false
          }} 
        />
        <Stack.Screen 
          name="academies-paris" 
          options={{ 
            title: 'Académies',
            headerShown: false
          }} 
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
