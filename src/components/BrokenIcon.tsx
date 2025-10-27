import { View } from "react-native";
import { useUnistyles } from "react-native-unistyles";
import { Image } from "expo-image";

// Simple SVG circle as base64 data URI
const ICON_SOURCE =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNCIgY3k9IjI0IiByPSIyMCIgZmlsbD0id2hpdGUiLz48L3N2Zz4=";

/**
 * This component demonstrates the bug:
 * - Uses expo-image with tintColor (like real Icon component)
 * - React Compiler memoizes this component
 * - When theme changes, Unistyles updates internally
 * - But React Compiler doesn't recognize the change
 * - Result: Icon tintColor stays the old color until component remounts
 */
export const BrokenIcon = () => {
  const { theme } = useUnistyles();

  return (
    <View
      style={{
        width: 50,
        height: 50,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        source={{ uri: ICON_SOURCE }}
        style={{ width: 40, height: 40 }}
        contentFit="contain"
        tintColor={theme.colors.iconTint}
      />
    </View>
  );
};
