import { Text, type TextProps } from 'react-native';
import { color, type, type TypeVariant } from '@/theme/tokens';

type Tone = 'text' | 'mid' | 'sand' | 'bad' | 'warn' | 'ink';

export function Txt({ variant = 'body', tone = 'text', style, ...rest }: TextProps & { variant?: TypeVariant; tone?: Tone }) {
  return <Text {...rest} style={[type[variant], { color: color[tone] }, style]} />;
}
