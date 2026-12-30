import * as WebBrowser from "expo-web-browser";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { GuideResourceCard } from "@/components/guide-resource-card";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { GUIDE_LAST_REVIEWED, GUIDE_SECTIONS } from "@/constants/guide";
import { MaxContentWidth, Spacing } from "@/constants/theme";

async function openResource(url: string) {
  try {
    await WebBrowser.openBrowserAsync(url);
  } catch {
    Alert.alert(
      "Could not open the link",
      "Check your internet connection and try again.",
    );
  }
}

export default function GuideScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <ThemedText type="subtitle">Dengue Guide</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Official references for doctors. Links open the original source
              and need an internet connection.
            </ThemedText>
            <ThemedText type="smallBold" themeColor="textSecondary">
              List reviewed: {GUIDE_LAST_REVIEWED}
            </ThemedText>
          </View>

          {GUIDE_SECTIONS.map((section) => (
            <View key={section.title} style={styles.section}>
              <ThemedText accessibilityRole="header" style={styles.heading}>
                {section.title}
              </ThemedText>
              {section.resources.map((resource) => (
                <GuideResourceCard
                  key={resource.id}
                  resource={resource}
                  onPress={() => openResource(resource.url)}
                />
              ))}
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", justifyContent: "center" },
  safeArea: { flex: 1, maxWidth: MaxContentWidth, width: "100%" },
  scrollContent: { padding: Spacing.five, gap: Spacing.five },
  header: { gap: Spacing.two },
  section: { gap: Spacing.three },
  heading: { fontSize: 18, lineHeight: 26, fontWeight: 700 },
});
