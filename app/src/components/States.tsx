import { ActivityIndicator, View } from 'react-native';
import { color, space } from '@/theme/tokens';
import { Card } from './Card';
import { Press } from './Press';
import { Txt } from './Txt';

export function Loading({ label = 'Loading' }: { label?: string }) {
  return (
    <View accessibilityLabel={label} accessibilityRole="progressbar" style={{ padding: space.xxl, alignItems: 'center' }}>
      <ActivityIndicator color={color.mid} />
    </View>
  );
}

export function Empty({ title, body }: { title: string; body?: string }) {
  return (
    <Card style={{ alignItems: 'flex-start' }}>
      <Txt variant="heading">{title}</Txt>
      {body ? <Txt tone="mid">{body}</Txt> : null}
    </Card>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <Card accessibilityRole="alert" style={{ borderColor: color.bad }}>
      <Txt variant="heading" tone="bad">Something went wrong</Txt>
      <Txt tone="mid">{message}</Txt>
      {onRetry ? (
        <Press onPress={onRetry} style={{ alignSelf: 'flex-start', justifyContent: 'center' }}>
          <Txt variant="label" tone="sand">Try again</Txt>
        </Press>
      ) : null}
    </Card>
  );
}
