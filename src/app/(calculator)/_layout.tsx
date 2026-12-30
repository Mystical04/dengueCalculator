import { Stack } from "expo-router";

import { useStackOptions } from "@/hooks/use-stack-options";

export const unstable_settings = { anchor: "index" };

export default function CalculatorLayout() {
  return (
    <Stack screenOptions={useStackOptions()}>
      <Stack.Screen
        name="index"
        options={{ title: "Calculate", headerShown: false }}
      />
      <Stack.Screen name="results" options={{ title: "Results" }} />
    </Stack>
  );
}
