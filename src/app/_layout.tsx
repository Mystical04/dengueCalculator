import { Ionicons } from "@expo/vector-icons";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "expo-router/react-navigation";
import { Tabs } from "expo-router/js-tabs";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { useTheme } from "@/hooks/use-theme";

// Tall enough for 12pt labels, which the default bar height clips.
const TAB_BAR_HEIGHT = 60;

// Always open on Calculate, never on the locked History tab.
export const unstable_settings = { anchor: "(calculator)" };

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const isDark = useColorScheme() === "dark";
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const baseTheme = isDark ? DarkTheme : DefaultTheme;

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ThemeProvider
      value={{
        ...baseTheme,
        colors: {
          ...baseTheme.colors,
          primary: theme.primary,
          background: theme.background,
          card: theme.card,
          text: theme.text,
          border: theme.border,
          notification: theme.danger,
        },
      }}
    >
      <StatusBar style={isDark ? "light" : "dark"} />
      <Tabs
        backBehavior="initialRoute"
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: theme.primary,
          tabBarInactiveTintColor: theme.textSecondary,
          tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
          tabBarHideOnKeyboard: true,
          tabBarStyle: { height: TAB_BAR_HEIGHT + insets.bottom },
        }}
      >
        <Tabs.Screen
          name="(calculator)"
          options={{
            title: "Calculate",
            tabBarIcon: ({ size, focused }) => (
              <Ionicons
                name={focused ? "calculator" : "calculator-outline"}
                size={size}
                color={focused ? theme.primary : theme.textSecondary}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="(history)"
          options={{
            title: "History",
            tabBarIcon: ({ size, focused }) => (
              <Ionicons
                name={focused ? "time" : "time-outline"}
                size={size}
                color={focused ? theme.primary : theme.textSecondary}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="guide"
          options={{
            title: "Guide",
            tabBarIcon: ({ size, focused }) => (
              <Ionicons
                name={focused ? "book" : "book-outline"}
                size={size}
                color={focused ? theme.primary : theme.textSecondary}
              />
            ),
          }}
        />
      </Tabs>
    </ThemeProvider>
  );
}
