import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, HankenGrotesk_400Regular, HankenGrotesk_500Medium, HankenGrotesk_600SemiBold, HankenGrotesk_700Bold } from '@expo-google-fonts/hanken-grotesk';
import { View } from 'react-native';
import { TabBar } from '@/components/TabBar';
import { Loading } from '@/components/States';
import { color } from '@/theme/tokens';

export default function RootLayout() {
  const [loaded, error] = useFonts({ HankenGrotesk_400Regular, HankenGrotesk_500Medium, HankenGrotesk_600SemiBold, HankenGrotesk_700Bold });
  // A failed font load falls back to the system font instead of blocking the app.
  if (!loaded && !error) return <View style={{ flex: 1, backgroundColor: color.bg }}><Loading /></View>;
  return (
    <>
      <StatusBar style="light" />
      <Tabs tabBar={(p) => <TabBar {...p} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: color.bg } }}>
        <Tabs.Screen name="index" options={{ title: 'Today' }} />
        <Tabs.Screen name="meals" options={{ title: 'Meals' }} />
        <Tabs.Screen name="shop" options={{ title: 'Shop' }} />
        <Tabs.Screen name="train" options={{ title: 'Train' }} />
        <Tabs.Screen name="more" options={{ title: 'More' }} />
      </Tabs>
    </>
  );
}
