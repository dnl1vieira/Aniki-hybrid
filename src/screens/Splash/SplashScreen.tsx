import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/fonts';

interface Props {
  onDone: () => void;
}

export function SplashScreen({ onDone }: Props) {
  const screenOpacity = useRef(new Animated.Value(1)).current;
  const barWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 800ms → começa a barra de loading
    const t1 = setTimeout(() => {
      Animated.timing(barWidth, {
        toValue: 40,
        duration: 1200,
        useNativeDriver: false,
      }).start();
    }, 800);

    // 2200ms → tela faz fade out
    const t2 = setTimeout(() => {
      Animated.timing(screenOpacity, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }).start();
    }, 2200);

    // 2800ms → chama onDone
    const t3 = setTimeout(onDone, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: screenOpacity }]}>
      <View style={styles.content}>
        <View style={styles.logoBox}>
          <Text style={styles.kanji}>兄</Text>
        </View>
        <Text style={styles.title}>aniki</Text>
        <Text style={styles.tagline}>anime com seus aniki</Text>
      </View>

      <View style={styles.barTrack}>
        <Animated.View style={[styles.barFill, { width: barWidth }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    gap: 16,
  },
  logoBox: {
    width: 72,
    height: 72,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kanji: {
    fontFamily: fonts.display,
    fontSize: 34,
    color: colors.textPrimary,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 36,
    color: colors.textPrimary,
    letterSpacing: -1,
  },
  tagline: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textMuted,
    letterSpacing: 1,
    marginTop: 4,
  },
  barTrack: {
    position: 'absolute',
    bottom: 60,
    width: 40,
    height: 1,
    backgroundColor: colors.border,
    borderRadius: 1,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 1,
  },
});
