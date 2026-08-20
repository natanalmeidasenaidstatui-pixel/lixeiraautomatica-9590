import { router } from "expo-router";
import { ScreenPlaceholder } from "@/components/screen-placeholder";

export default function HomeScreen() {
  return (
    <ScreenPlaceholder
      titulo="Home"
      rota="app/(tabs)/index"
      acoes={[
        { label: "Abrir Sobre", onPress: () => router.push("/sobre") },
        { label: "Abrir O que é?", onPress: () => router.push("/o-que-e") },
        { label: "Abrir Códigos", onPress: () => router.push("/codigos") },
        {
          label: "Abrir detalhe (stack)",
          onPress: () => router.push("/detalhe/1"),
        },
      ]}
    />
  );
}
