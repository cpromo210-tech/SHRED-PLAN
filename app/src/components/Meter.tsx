import { View } from 'react-native';
import { color, radius } from '@/theme/tokens';

// Progress track. Turns warn near the target and bad once past it, as v5 did for calories.
export function Meter({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = Math.min(1, max ? value / max : 0);
  const fill = value > max * 1.05 ? color.bad : value > max * 0.9 ? color.warn : color.sand;
  return (
    <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max, now: value }} style={{ height: 6, borderRadius: radius.pill, backgroundColor: color.line2, overflow: 'hidden' }}>
      <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: fill, borderRadius: radius.pill }} />
    </View>
  );
}
