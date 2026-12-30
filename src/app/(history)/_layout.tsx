import { Stack } from "expo-router";

import { BiometricGate } from "@/components/biometric-gate";
import { useStackOptions } from "@/hooks/use-stack-options";

export const unstable_settings = { anchor: "history" };

export default function HistoryLayout() {
  const stackOptions = useStackOptions();

  return (
    <BiometricGate>
      <Stack screenOptions={stackOptions}>
        <Stack.Screen
          name="history"
          options={{ title: "History", headerShown: false }}
        />
        <Stack.Screen
          name="patient-history"
          options={{ title: "Patient History" }}
        />
        <Stack.Screen
          name="history-detail"
          options={{ title: "Record Detail" }}
        />
        <Stack.Screen
          name="new-regime"
          options={{ title: "New Fluid Regime" }}
        />
      </Stack>
    </BiometricGate>
  );
}
