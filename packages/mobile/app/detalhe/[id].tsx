import { useLocalSearchParams, router } from "expo-router";
import { ScreenPlaceholder } from "@/components/screen-placeholder";

export default function DetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScreenPlaceholder
      titulo={`Detalhe: ${id}`}
      rota="app/detalhe/[id]"
      acoes={[{ label: "Voltar", onPress: () => router.back() }]}
    />
  );
}
