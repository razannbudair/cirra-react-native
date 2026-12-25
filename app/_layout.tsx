import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AppState, useModel } from "../src/model";
import { usePalette } from "../src/ui";
function Navigator() {
  const { dark } = useModel(),
    p = usePalette();
  return (
    <>
      <StatusBar style={dark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: p.bg },
        }}
      />
    </>
  );
}
export default function Layout() {
  return (
    <AppState>
      <Navigator />
    </AppState>
  );
}
