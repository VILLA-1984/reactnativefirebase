import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  visible: boolean;
  mensagem: string;
  onConfirmar: () => void;
  onCancelar: () => void;
}

export default function ModalConfirmar({ visible, mensagem, onConfirmar, onCancelar }: Props) {
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onCancelar}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.mensagem}>{mensagem}</Text>
          <View style={styles.botoes}>
            <TouchableOpacity style={[styles.botao, styles.cancelar]} onPress={onCancelar}>
              <Text style={styles.textoCancelar}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.botao, styles.confirmar]} onPress={onConfirmar}>
              <Text style={styles.textoConfirmar}>Excluir</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 24,
    width: 300,
    gap: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  mensagem: {
    fontSize: 16,
    color: "#111827",
    textAlign: "center",
    lineHeight: 24,
  },
  botoes: {
    flexDirection: "row",
    gap: 12,
  },
  botao: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  cancelar: {
    borderWidth: 1,
    borderColor: "#d1d5db",
  },
  confirmar: {
    backgroundColor: "#dc2626",
  },
  textoCancelar: {
    fontSize: 15,
    color: "#374151",
    fontWeight: "600",
  },
  textoConfirmar: {
    fontSize: 15,
    color: "#ffffff",
    fontWeight: "600",
  },
});
