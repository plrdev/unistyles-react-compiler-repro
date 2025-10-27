import { View, Text, Button, ScrollView } from "react-native";
import { UnistylesRuntime, useUnistyles } from "react-native-unistyles";
import { BrokenIcon } from "../src/components/BrokenIcon";
import { WorkingIcon } from "../src/components/WorkingIcon";
import { StyleSheetBasedIcon } from "../src/components/StyleSheetBasedIcon";

// Add key to force remount - helps demonstrate the bug more reliably
import { useState } from "react";

export default function Index() {
  const [resetKey, setResetKey] = useState(0);
  const { theme } = useUnistyles();

  const toggleTheme = () => {
    UnistylesRuntime.setTheme(
      UnistylesRuntime.themeName === "light" ? "dark" : "light"
    );
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={{ padding: 20 }}
    >
      <Text
        style={{ fontSize: 24, color: theme.colors.text, marginBottom: 20 }}
      >
        React Compiler + Unistyles Bug Reproduction
      </Text>

      <Text
        style={{ fontSize: 16, color: theme.colors.text, marginBottom: 20 }}
      >
        Current theme: {UnistylesRuntime.themeName}
      </Text>

      <Button title="Toggle Theme" onPress={toggleTheme} />

      <View style={{ marginTop: 20, marginBottom: 20 }}>
        <Button
          title="Reset Components (Force Remount)"
          onPress={() => setResetKey((k) => k + 1)}
          color="#666666"
        />
        <Text style={{ fontSize: 12, color: theme.colors.text, marginTop: 5 }}>
          After toggling theme, press this to see the bug clearly
        </Text>
      </View>

      <View key={`broken-${resetKey}`} style={{ marginTop: 20 }}>
        <Text
          style={{ fontSize: 18, color: theme.colors.text, marginBottom: 10 }}
        >
          ❌ Broken Icon (React Compiler optimized)
        </Text>
        <Text
          style={{ fontSize: 14, color: theme.colors.text, marginBottom: 10 }}
        >
          This icon does NOT update when theme changes because React Compiler
          memoizes it.
        </Text>
        <BrokenIcon />
      </View>

      <View key={`working-${resetKey}`} style={{ marginTop: 40 }}>
        <Text
          style={{ fontSize: 18, color: theme.colors.text, marginBottom: 10 }}
        >
          ✅ Working Icon (with "use no memo")
        </Text>
        <Text
          style={{ fontSize: 14, color: theme.colors.text, marginBottom: 10 }}
        >
          This icon DOES update because it uses 'use no memo' directive.
        </Text>
        <WorkingIcon />
      </View>

      <View key={`stylesheet-${resetKey}`} style={{ marginTop: 40 }}>
        <Text
          style={{ fontSize: 18, color: theme.colors.text, marginBottom: 10 }}
        >
          ✅ StyleSheet-based Icon (React Compiler compatible)
        </Text>
        <Text
          style={{ fontSize: 14, color: theme.colors.text, marginBottom: 10 }}
        >
          This icon DOES update because it uses StyleSheet.create().
        </Text>
        <StyleSheetBasedIcon />
      </View>

      <View
        style={{
          marginTop: 40,
          padding: 20,
          backgroundColor: theme.colors.primary,
        }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 14 }}>
          Reproduction Steps:{"\n\n"}
          1. Toggle the theme (light ↔ dark){"\n"}
          2. All icons update (due to Fast Refresh in dev mode){"\n"}
          3. Press "Reset Components" to force remount{"\n"}
          4. Toggle theme again{"\n"}
          5. Broken Icon stays old color, others update correctly{"\n\n"}
          This demonstrates React Compiler memoization breaking Unistyles theme
          reactivity.
        </Text>
      </View>
    </ScrollView>
  );
}
