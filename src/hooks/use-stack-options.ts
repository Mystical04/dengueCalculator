import { useTheme } from "@/hooks/use-theme";

/** Header styling for the stacks inside each tab. */
export function useStackOptions() {
  const theme = useTheme();

  return {
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.primary,
    headerShadowVisible: false,
    // Screens show their own large title, so the header only holds the back button.
    headerTitle: "",
    contentStyle: { backgroundColor: theme.background },
  };
}
