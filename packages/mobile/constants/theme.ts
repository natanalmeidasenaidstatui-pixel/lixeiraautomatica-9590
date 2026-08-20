import { Platform } from "react-native";

/**
 * App color tokens. Recolor these to brand the app — every screen and component
 * reads from here via `useColors()` (see `hooks/use-colors.ts`), so changing a
 * value here updates the whole app in both light and dark mode.
 *
 * The token names mirror the web app's design tokens (`packages/web/src/web/styles.css`)
 * so the two platforms share one vocabulary: `background`, `foreground`, `card`,
 * `primary`, `muted`, `border`, etc. Values are plain hex/rgba strings — React
 * Native's StyleSheet does not support CSS color functions like `oklch()`.
 */
export const Colors = {
  light: {
    background: "#FFF6E5",
    foreground: "#241C16",
    card: "#FFECCD",
    cardForeground: "#241C16",
    primary: "#D6302A",
    primaryForeground: "#FFF6E5",
    secondary: "#F5C518",
    secondaryForeground: "#241C16",
    muted: "#FFECCD",
    mutedForeground: "#6B4A2F",
    accent: "#F5C518",
    accentForeground: "#241C16",
    border: "#241C16",
    destructive: "#A71F1B",
    success: "#2E7D32",
    warning: "#D97706",
  },
  dark: {
    background: "#1A1310",
    foreground: "#FFF6E5",
    card: "#241C16",
    cardForeground: "#FFF6E5",
    primary: "#F5C518",
    primaryForeground: "#241C16",
    secondary: "#3A2C22",
    secondaryForeground: "#FFF6E5",
    muted: "#3A2C22",
    mutedForeground: "#C9B49C",
    accent: "#D6302A",
    accentForeground: "#FFF6E5",
    border: "#4A382C",
    destructive: "#EF4444",
    success: "#22C55E",
    warning: "#F59E0B",
  },
} as const;

export type ColorScheme = keyof typeof Colors;
export type ThemeColors = (typeof Colors)[ColorScheme];

/**
 * Platform-appropriate font families. Use for `fontFamily` in styles, or load a
 * custom font with `useFonts` from `expo-font` and reference it here.
 */
export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', sans-serif",
    mono: "'SF Mono', 'Roboto Mono', monospace",
  },
});
