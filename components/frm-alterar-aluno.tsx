import { useFocusRefresh } from "@/hooks/use-focus-refresh";
import { db } from "@/lib/firebase";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useCallback, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

export default function FrmAlterar() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [nomeAluno, setNomeAluno] = useState("");
  const [idadeAluno, setIdadeAluno] = useState("");
  const [emailAluno, setEmailAluno] = useState("");
  const [loading, setLoading] = useState(false);

  const carregarAluno = useCallback(async () => {
    if (!id) return;
    try {
      const snap = await getDoc(doc(db, "alunos", id));
      if (snap.exists()) {
        const data = snap.data();
        setNomeAluno(data.nome ?? "");
        setIdadeAluno(String(data.idade ?? ""));
        setEmailAluno(data["e-mail"] ?? "");
      } else {
        Toast.show({ type: "error", text1: "Erro!", text2: "Aluno não encontrado." });
      }
    } catch (error: any) {
      Toast.show({ type: "error", text1: "Erro!", text2: "Não foi possível carregar o aluno. " + error.message });
    }
  }, [id]);

  useFocusRefresh(carregarAluno);

  async function atualizarAluno() {
    if (!id) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, "alunos", id), {
        nome: nomeAluno,
        idade: idadeAluno,
        "e-mail": emailAluno,
      });
      Toast.show({
        type: "success",
        text1: "Sucesso!",
        text2: `Aluno ${nomeAluno} atualizado com sucesso!`,
      });
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Aluno não foi atualizado!",
        text2: error.message,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        <Ionicons name="create-outline" size={20} color="#111827" /> Atualização de Aluno
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Informe seu nome"
        placeholderTextColor="#6b7280"
        value={nomeAluno}
        onChangeText={setNomeAluno}
      />

      <TextInput
        style={styles.input}
        placeholder="Informe sua idade"
        placeholderTextColor="#6b7280"
        keyboardType="numeric"
        value={idadeAluno}
        onChangeText={setIdadeAluno}
      />

      <TextInput
        style={styles.input}
        placeholder="Informe seu e-mail"
        placeholderTextColor="#6b7280"
        autoCapitalize="none"
        keyboardType="email-address"
        value={emailAluno}
        onChangeText={setEmailAluno}
      />

      <Toast />

      <TouchableOpacity style={styles.button} onPress={atualizarAluno} disabled={loading}>
        <Ionicons name="save-outline" size={18} color="#ffffff" />
        <Text style={styles.buttonText}>Alterar Aluno</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 24,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: "#111827",
    marginBottom: 16,
  },
  button: {
    height: 48,
    backgroundColor: "#16a34a",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
  },
  buttonText: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "700",
  },
});
