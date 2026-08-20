import { StyleSheet, Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColors } from "@/hooks/use-colors";

type Props = {
  titulo: string;
  rota: string;
  /** Ações de navegação disponíveis a partir desta tela */
  acoes?: { label: string; onPress: () => void }[];
};

/**
 * Placeholder de tela — estrutura de navegação pronta, layout ainda não.
 * Cada tela do app usa este componente até o design ser implementado.
 */
export function ScreenPlaceholder({ titulo, rota, acoes = [] }: Props) {
  const colors = useColors();

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.content}>
        <Text style={[styles.badge, { color: colors.mutedForeground }]}>
          {rota}
        </Text>
        <Text style={[styles.title, { color: colors.foreground }]}>
          {titulo}
        </Text>
        <View
          style={[
            styles.box,
            { borderColor: colors.border, backgroundColor: colors.card },
          ]}
        >
          <Text style={[styles.boxText, { color: colors.mutedForeground }]}>
            Conteúdo desta tela ainda não implementado.
          </Text>
        </View>

        {acoes.map((a) => (
          <Pressable
            key={a.label}
            onPress={a.onPress}
            style={[styles.button, { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.buttonText, { color: colors.primaryForeground }]}>
              {a.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 20, gap: 12 },
  badge: { fontSize: 12, letterSpacing: 1, textTransform: "uppercase" },
  title: { fontSize: 30, fontWeight: "700" },
  box: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 16,
    padding: 24,
    marginTop: 8,
  },
  boxText: { fontSize: 14 },
  button: {
    marginTop: 8,
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  buttonText: { fontWeight: "600" },
});
