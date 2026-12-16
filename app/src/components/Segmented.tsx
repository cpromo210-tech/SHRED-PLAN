import { ScrollView, View } from 'react-native';
import { color, radius, space } from '@/theme/tokens';
import { Press } from './Press';
import { Txt } from './Txt';

// Sub-section switcher inside a tab (for example Meals: Plan, Recipes, Bank).
export function Segmented<T extends string>({ items, value, onChange }: { items: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="tablist">
      <View style={{ flexDirection: 'row', backgroundColor: color.card, borderColor: color.line2, borderWidth: 1, borderRadius: radius.pill, padding: space.xs, gap: space.xs }}>
        {items.map((it) => {
          const on = it === value;
          return (
            <Press
              key={it}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              onPress={() => onChange(it)}
              style={{ paddingHorizontal: space.lg, justifyContent: 'center', borderRadius: radius.pill, backgroundColor: on ? color.text : 'transparent' }}
            >
              <Txt variant="label" style={{ color: on ? color.ink : color.mid }}>{it}</Txt>
            </Press>
          );
        })}
      </View>
    </ScrollView>
  );
}
