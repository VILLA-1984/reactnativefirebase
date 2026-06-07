import { useFocusRefresh } from "@/hooks/use-focus-refresh";
import { db } from "@/lib/firebase";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";
import ModalConfirmar from "./modal-confirmar";

interface Aluno {
  id: string;
  nome: string;
  idade: string;
  email: string;
}

export default function LstAluno() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [alunoParaExcluir, setAlunoParaExcluir] = useState<Aluno | null>(null);

  const carregarAlunos = useCallback(async () => {
    try {
      const snapshot = await getDocs(collection(db, "alunos"));
      const lista: Aluno[] = snapshot.docs.map((d) => ({
        id: d.id,
        nome: d.data().nome,
        idade: String(d.data().idade),
        email: d.data()["e-mail"],
      }));
      setAlunos(lista);
    } catch (error: any) {
      Toast.show({ type: "error", text1: "Erro!", text2: "Não foi possível carregar os alunos. " + error.message });
    }
  }, []);

  useFocusRefresh(carregarAlunos);

  async function excluirAluno() {
    if (!alunoParaExcluir) return;
    try {
      await deleteDoc(doc(db, "alunos", alunoParaExcluir.id));
      setAlunoParaExcluir(null);
      Toast.show({ type: "success", text1: "Sucesso!", text2: "Aluno excluído com sucesso!" });
      carregarAlunos();
    } catch (error: any) {
      setAlunoParaExcluir(null);
      Toast.show({ type: "error", text1: "Erro ao excluir!", text2: error.message });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.listTitle}>Consultar Alunos</Text>
      <FlatList
        data={alunos}
        contentContainerStyle={styles.listContent}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum aluno encontrado.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.name}>{item.nome}</Text>
              <Text style={styles.meta}>{`${item.idade} anos  |  ${item.email}`}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.actionButton, styles.editButton]}
                onPress={() => router.push({ pathname: "/altAluno", params: { id: item.id } })}
              >
                <Ionicons name="create-outline" size={26} color="#ffffff" />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.deleteButton]}
                onPress={() => setAlunoParaExcluir(item)}
              >
                <Ionicons name="trash-outline" size={26} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <ModalConfirmar
        visible={!!alunoParaExcluir}
        mensagem={`Deseja excluir o aluno "${alunoParaExcluir?.nome}"?`}
        onConfirmar={excluirAluno}
        onCancelar={() => setAlunoParaExcluir(null)}
      />

      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 8,
  },
  listContent: {
    flexGrow: 1,
    paddingTop: 12,
    paddingBottom: 24,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    marginTop: 12,
    marginBottom: 10,
    paddingHorizontal: 8,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 80,
    paddingLeft: 16,
    paddingRight: 8,
    borderBottomWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#ffffff",
  },
  cardInfo: {
    flex: 1,
    paddingVertical: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "500",
    color: "#111827",
    marginBottom: 4,
  },
  meta: {
    fontSize: 13,
    color: "#6b7280",
  },
  actions: {
    flexDirection: "row",
    gap: 8,
    paddingLeft: 8,
  },
  actionButton: {
    width: 52,
    height: 52,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#16a34a",
  },
  deleteButton: {
    backgroundColor: "#dc2626",
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 16,
    marginTop: 32,
  },
});
