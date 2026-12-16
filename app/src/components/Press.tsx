import { useRef } from 'react';
import { Animated, Platform, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import * as Haptics from 'expo-haptics';
import { hit, motion } from '@/theme/tokens';
import { useReducedMotion } from './useReducedMotion';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Every tappable thing goes through here: 44px minimum, spring squeeze, light haptic on phones.
export function Press({ style, onPressIn, onPressOut, onPress, ...rest }: Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle> }) {
  const scale = useRef(new Animated.Value(1)).current;
  const reduced = useReducedMotion();
  const to = (v: number, cfg: { speed: number; bounciness: number }) =>
    reduced ? scale.setValue(1) : Animated.spring(scale, { toValue: v, useNativeDriver: Platform.OS !== 'web', ...cfg }).start();
  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...rest}
      onPressIn={(e) => { to(motion.pressScale, motion.press); onPressIn?.(e); }}
      onPressOut={(e) => { to(1, motion.release); onPressOut?.(e); }}
      onPress={(e) => { if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {}); onPress?.(e); }}
      style={[{ minHeight: hit, minWidth: hit, transform: [{ scale }] }, style]}
    />
  );
}
