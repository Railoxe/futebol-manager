import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Player } from "../types/player";

type Props = {
  player: Player;
  onRemove: (id: string) => void;
};

export const PlayerItem: React.FC<Props> = ({ player, onRemove }) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.name}>{player.name}</Text>
        <Text style={styles.position}>{player.position}</Text>
      </View>
      <TouchableOpacity style={styles.removeBtn} onPress={() => {
        Alert.alert("Remover jogador", `Remover ${player.name}?`, [
          { text: "Cancelar", style: "cancel" },
          { text: "Remover", style: "destructive", onPress: () => onRemove(player.id) }
        ]);
      }}>
        <Text style={{ color: "white" }}>Remover</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: "row", justifyContent: "space-between", padding: 12, borderBottomWidth: 1, borderColor: "#eee" },
  name: { fontSize: 16, fontWeight: "600" },
  position: { fontSize: 13, color: "#666" },
  removeBtn: { backgroundColor: "#d9534f", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, alignSelf: "center" }
});
