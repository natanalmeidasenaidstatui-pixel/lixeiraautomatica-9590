import { router } from "expo-router";
import { ScreenPlaceholder } from "@/components/screen-placeholder";

export default function CodigosScreen() {
  return (
    <ScreenPlaceholder
      titulo="Códigos"
      rota="app/(tabs)/codigos"
      acoes={[
        {
          label: "Abrir detalhe do código (stack)",
          onPress: () => router.push("/detalhe/codigo-principal"),
        },
      ]}
    />
  );
}
