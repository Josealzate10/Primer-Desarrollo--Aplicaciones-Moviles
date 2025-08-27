import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack initialRouteName="bienvenida">
      <Stack.Screen name="bienvenida" options={{ title: "Bienvenido(a)" }} />
      <Stack.Screen name="index" options={{ title: "Inicio" }} />
    </Stack>
  );
}
