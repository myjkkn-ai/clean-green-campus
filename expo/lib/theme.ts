import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#f6faf6",
    foreground: "#173022",
    card: "#ffffff",
    cardForeground: "#173022",
    primary: "#1f6b43",
    primaryForeground: "#ffffff",
    secondary: "#e7f2e9",
    secondaryForeground: "#173022",
    muted: "#ebf1ec",
    mutedForeground: "#4e6353",
    destructive: "#b32d26",
    destructiveForeground: "#ffffff",
    border: "#dce7de",
    input: "#e7f2e9",
  },
  dark: {
    background: "#0f1712",
    foreground: "#e8f2e9",
    card: "#17241b",
    cardForeground: "#e8f2e9",
    primary: "#a5dbaf",
    primaryForeground: "#112018",
    secondary: "#24372a",
    secondaryForeground: "#e8f2e9",
    muted: "#26362c",
    mutedForeground: "#b7c9ba",
    destructive: "#ff756b",
    destructiveForeground: "#26100f",
    border: "#35463a",
    input: "#24372a",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
