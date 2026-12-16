import { View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { Dumbbell, LayoutGrid, ShoppingCart, Sun, UtensilsCrossed } from 'lucide-react-native';
import { color, radius, space } from '@/theme/tokens';
import { Press } from './Press';
import { Txt } from './Txt';

const ICON = { index: Sun, meals: UtensilsCrossed, shop: ShoppingCart, train: Dumbbell, more: LayoutGrid } as const;

// Floating glass pill: the active tab shows icon and label, the others icon only (Graphite spec).
export function TabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const inset = useSafeAreaInsets();
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: inset.bottom + space.md, alignItems: 'center' }}>
      <BlurView
        intensity={40}
        tint="dark"
        accessibilityRole="tablist"
        style={{ flexDirection: 'row', gap: space.xs, padding: space.xs + 2, borderRadius: radius.pill, overflow: 'hidden', backgroundColor: color.glass, borderColor: color.line2, borderWidth: 1 }}
      >
        {state.routes.map((route, i) => {
          const on = state.index === i;
          const label = String(descriptors[route.key].options.title ?? route.name);
          const Icon = ICON[route.name as keyof typeof ICON] ?? LayoutGrid;
          return (
            <Press
              key={route.key}
              accessibilityRole="tab"
              accessibilityLabel={label}
              accessibilityState={{ selected: on }}
              onPress={() => {
                const ev = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!on && !ev.defaultPrevented) navigateToTab(route.key);
              }}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, height: 52, paddingHorizontal: on ? space.xl : space.md, borderRadius: radius.pill, backgroundColor: on ? color.text : 'transparent' }}
            >
              <Icon size={22} color={on ? color.ink : color.mid} strokeWidth={1.75} />
              {on ? <Txt variant="label" style={{ color: color.ink }}>{label}</Txt> : null}
            </Press>
          );
        })}
      </BlurView>
    </View>
  );
}
