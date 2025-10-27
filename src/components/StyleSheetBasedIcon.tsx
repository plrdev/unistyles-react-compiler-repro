import { View, Text } from "react-native";
import { StyleSheet } from "react-native-unistyles";

/**
 * This component also works correctly:
 * - Uses StyleSheet.create() which has its own reactivity
 * - React Compiler can optimize this component
 * - Theme changes work because styles are computed by Unistyles
 */
export const StyleSheetBasedIcon = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>●</Text>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.iconTint,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    color: theme.colors.background,
    fontSize: 24,
  },
}));
