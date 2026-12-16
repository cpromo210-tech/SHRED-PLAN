import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { color, space } from '@/theme/tokens';
import { Txt } from './Txt';

export const TAB_BAR_SPACE = 104; // floating bar height plus its gap, so content never hides under it

// Header pattern from AGENTS.md: small muted line, headline, muted second line.
export function Screen({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: string; children: React.ReactNode }) {
  const inset = useSafeAreaInsets();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: color.bg }} contentContainerStyle={{ paddingTop: inset.top + space.xl, paddingBottom: inset.bottom + TAB_BAR_SPACE, paddingHorizontal: space.lg, gap: space.md }}>
      <View style={{ gap: space.xs, marginBottom: space.sm }}>
        {eyebrow ? <Txt variant="label" tone="mid">{eyebrow}</Txt> : null}
        <Txt variant="title" accessibilityRole="header">{title}</Txt>
        {subtitle ? <Txt variant="title" tone="mid">{subtitle}</Txt> : null}
      </View>
      {children}
    </ScrollView>
  );
}
