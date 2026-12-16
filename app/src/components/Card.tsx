import { View, type ViewProps } from 'react-native';
import { color, radius, space } from '@/theme/tokens';

export function Card({ style, ...rest }: ViewProps) {
  return <View {...rest} style={[{ backgroundColor: color.card, borderColor: color.line, borderWidth: 1, borderRadius: radius.card, padding: space.lg, gap: space.sm }, style]} />;
}
