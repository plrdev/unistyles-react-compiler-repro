# React Compiler + Unistyles v3 Incompatibility Reproduction

This is a minimal reproduction case demonstrating an incompatibility between React 19's React Compiler and Unistyles v3.

## The Bug

When React Compiler is enabled, components that use `useUnistyles()` to access theme values and pass them as props **can get stuck in a broken state** where they fail to re-render when the theme changes. Once this broken state occurs, the component remains memoized with stale theme values on all subsequent theme changes until it is reset or the app is refreshed. This issue appears intermittently after several theme toggle cycles.

Requirements:

- Node.js 18+
- iOS Simulator (Mac) or Android Emulator
- Xcode (for iOS) or Android Studio (for Android)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Build Development Client

**For iOS:**

```bash
npm run prebuild
npm run ios
```

**For Android:**

```bash
npm run prebuild
npm run android
```

**Note**: First build will take several minutes as it compiles native code.

### 3. Start Development Server

After the initial build, you can use:

```bash
npm start
```

## How to Reproduce

1. Build and run the development client (see Setup above)
2. Once the app launches, press the "Toggle Theme" button to switch between light/dark themes
3. Observe the three icons:
   - **❌ Broken Icon**: May NOT update (stays old color) - intermittent
   - **✅ Working Icon**: Updates correctly (uses `"use no memo"`)
   - **✅ StyleSheet Icon**: Updates correctly (uses `StyleSheet.create()`)

**Note**: The broken behavior is **intermittent** and may not appear immediately. If all icons update correctly on the first try:

- Press the "Reset Component" button to remount components
- Toggle the theme multiple times
- The issue typically manifests after several toggle cycles

⚠️ **Once the broken state occurs, it remains consistently broken**: The Broken Icon will continue to display stale colors on all subsequent theme toggles until you press "Reset Component" or refresh the app. The Working Icon and StyleSheet Icon will continue to update correctly throughout.

### Visual Example

![Broken State Screenshot](../assets/broken-state-screenshot.png)

In the screenshot above, you can see the broken state where the "Broken Icon" displays with a stale color while the "Working Icon" and "StyleSheet Icon" correctly reflect the current theme.

**Video Demonstration:**

https://github.com/user-attachments/assets/broken-state-demo.mp4

The video shows the theme being toggled multiple times. Notice how the Working Icon and StyleSheet Icon change colors correctly with each toggle, while the Broken Icon remains stuck with the same color, demonstrating the memoization issue.

### The Incompatibility

**React Compiler does not recognize Unistyles' Proxy-based subscriptions as reactive dependencies.**

When theme changes:

1. ✅ Unistyles updates its internal state
2. ✅ Unistyles fires change listeners
3. ❌ React Compiler's memoized components sometimes don't re-render
4. ❌ Components intermittently display with stale theme values

## Workarounds

```tsx
export const MyComponent = () => {
  "use no memo";

  const { theme } = useUnistyles();
  return <Icon tintColor={theme.colors.iconTint} />;
};
```

## Environment

- React: 19.1.0
- React Native: 0.81.4
- Expo SDK: 54.0.13
- Expo Router: 6.0.12
- Expo Dev Client: 6.0.15
- React Native Nitro Modules: 0.29.4
- Unistyles: 3.0.12
- React Compiler: 19.0.0-beta-af1b7da-20250417
- TypeScript: 5.9.2
- Build: Development Client (not Expo Go)
