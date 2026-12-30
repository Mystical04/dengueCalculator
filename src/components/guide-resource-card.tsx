import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { GuideResource, GuideStatus } from "@/constants/guide";
import { Spacing, ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

const STATUS: Record<
  GuideStatus,
  { label: string; text: ThemeColor; background: ThemeColor }
> = {
  current: { label: "Current", text: "bmiNormal", background: "bmiNormalBg" },
  superseded: {
    label: "Superseded",
    text: "danger",
    background: "bmiOverweightBg",
  },
  check: { label: "Check status", text: "warning", background: "warningBg" },
};

type GuideResourceCardProps = {
  resource: GuideResource;
  onPress: () => void;
};

export function GuideResourceCard({
  resource,
  onPress,
}: GuideResourceCardProps) {
  const theme = useTheme();
  const status = resource.status ? STATUS[resource.status] : null;

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={[
        resource.title,
        resource.edition,
        status?.label,
        resource.format,
      ]
        .filter(Boolean)
        .join(", ")}
      accessibilityHint="Opens the official source"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <Ionicons
        name={
          resource.format === "PDF" ? "document-text-outline" : "globe-outline"
        }
        size={22}
        color={theme.primary}
      />
      <View style={styles.body}>
        <ThemedText style={styles.title}>{resource.title}</ThemedText>
        <View style={styles.meta}>
          <ThemedText type="smallBold">{resource.edition}</ThemedText>
          {status && (
            <View
              style={[
                styles.badge,
                { backgroundColor: theme[status.background] },
              ]}
            >
              <ThemedText
                type="smallBold"
                themeColor={status.text}
                style={styles.badgeText}
              >
                {status.label}
              </ThemedText>
            </View>
          )}
        </View>
        <ThemedText type="small">{resource.description}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {resource.publisher} · {resource.format}
        </ThemedText>
      </View>
      <Ionicons name="open-outline" size={18} color={theme.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.three,
    borderWidth: 1,
    borderRadius: Spacing.three,
    padding: Spacing.three,
  },
  body: { flex: 1, gap: Spacing.one },
  title: { fontWeight: 700 },
  meta: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: Spacing.two,
  },
  badge: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Spacing.five,
  },
  badgeText: { fontSize: 12, lineHeight: 16 },
});
