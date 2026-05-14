import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import {
  PlayfairDisplay_400Regular_Italic,
  PlayfairDisplay_700Bold_Italic,
} from '@expo-google-fonts/playfair-display';
import {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
} from '@expo-google-fonts/outfit';
import { SpaceMono_400Regular } from '@expo-google-fonts/space-mono';
import { SplashScreen } from './src/screens/Splash';
import { colors } from './src/constants/colors';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular_Italic,
    PlayfairDisplay_700Bold_Italic,
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    SpaceMono_400Regular,
  });

  // Aguarda fontes antes de mostrar qualquer coisa
  if (!fontsLoaded) {
    return <View style={styles.blank} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}
      {/* splashDone → navegação principal vai aqui */}
    </View>
  );
}

const styles = StyleSheet.create({
  blank: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
