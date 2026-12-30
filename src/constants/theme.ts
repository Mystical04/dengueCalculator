/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#22302C",
    textSecondary: "#55655F",
    background: "#F3F6F4",
    backgroundElement: "#E8EEEB",
    card: "#FFFFFF",
    border: "#CBD7D1",
    primary: "#3A7266",
    primaryText: "#FFFFFF",
    danger: "#A63D35",
    warning: "#7A5512",
    warningBg: "#FAF1DC",
    bmiUnderweight: "#7A5512",
    bmiUnderweightBg: "#FAF1DC",
    bmiNormal: "#2F6B45",
    bmiNormalBg: "#E1EFE5",
    bmiOverweight: "#A63D35",
    bmiOverweightBg: "#F8E6E3",
  },
  dark: {
    text: "#E4ECE8",
    textSecondary: "#9DAEA7",
    background: "#141C1A",
    backgroundElement: "#1E2926",
    card: "#1E2926",
    border: "#3A4A44",
    primary: "#7DB8A8",
    primaryText: "#10201C",
    danger: "#E79A90",
    warning: "#E3BE78",
    warningBg: "#3A2E17",
    bmiUnderweight: "#E3BE78",
    bmiUnderweightBg: "#3A2E17",
    bmiNormal: "#93CBA5",
    bmiNormalBg: "#1D3526",
    bmiOverweight: "#E79A90",
    bmiOverweightBg: "#42231F",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
