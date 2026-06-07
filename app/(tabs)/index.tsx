import { auth } from "@/lib/firebase";
import { Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

export default function HomeScreen() {
  async function handleLogout() {
    try {
      await signOut(auth);
      router.replace("/(auth)");
    } catch (error: any) {
      Toast.show({ type: "error", text1: "Erro!", text2: error.message });
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="school" size={48} color="#16a34a" />
        <Text style={styles.title}>Gestão de Alunos</Text>
        <Text style={styles.subtitle}>O que deseja fazer?</Text>
      </View>

      <View style={styles.cards}>
        <TouchableOpacity style={styles.card} onPress={() => router.push("/cad-aluno")}>
          <Ionicons name="person-add-outline" size={32} color="#16a34a" />
          <Text style={styles.cardTitle}>Cadastrar Aluno</Text>
          <Text style={styles.cardDesc}>Adicione um novo aluno ao sistema</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push("/conAluno")}>
          <Ionicons name="people-outline" size={32} color="#16a34a" />
          <Text style={styles.cardTitle}>Consultar Alunos</Text>
          <Text style={styles.cardDesc}>Visualize, edite ou exclua alunos</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color="#dc2626" />
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>

      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 24,
    justifyContent: "space-between",
  },
  header: {
    alignItems: "center",
    marginTop: 48,
    gap: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
    marginTop: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
  },
  cards: {
    gap: 16,
  },
  card: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  cardDesc: {
    fontSize: 13,
    color: "#6b7280",
    textAlign: "center",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    marginBottom: 8,
  },
  logoutText: {
    fontSize: 16,
    color: "#dc2626",
    fontWeight: "600",
  },
});
