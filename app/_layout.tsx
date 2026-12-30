import { NAV_THEME } from "@/lib/theme";
import { PortalHost } from "@rn-primitives/portal";
import { Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import "../global.css";

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const activeScheme = colorScheme ?? 'light';

  return (
    <ThemeProvider value={NAV_THEME[activeScheme]}>
      <StatusBar style={activeScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}  />

      <PortalHost />
    </ThemeProvider>
  );
}
