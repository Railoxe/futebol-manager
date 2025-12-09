import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { Player } from "../types/player";

type Props = {
  visible: boolean;
  onClose: () => void;
  players: Player[];
  initialSelected?: string[];
  onConfirm: (selectedIds: string[]) => void;
};

export const PlayerSelector: React.FC<Props> = ({ visible, onClose, players, initialSelected = [], onConfirm }) => {
  const [selected, setSelected] = useState<string[]>(initialSelected);

  useEffect(() => {
    setSelected(initialSelected);
  }, [initialSelected, visible]);

  const toggle = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const render = ({ item }: { item: Player }) => (
    <TouchableOpacity onPress={() => toggle(item.id)} style={styles.item}>
      <Text style={{ fontWeight: selected.includes(item.id) ? "700" : "400" }}>{item.name} — {item.position}</Text>
      <Text>{selected.includes(item.id) ? "✓" : ""}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 12 }}>Selecionar Jogadores</Text>
        <FlatList data={players} keyExtractor={p => p.id} renderItem={render} />
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 16 }}>
          <TouchableOpacity style={styles.btn} onPress={onClose}><Text>Cancelar</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.btn, { backgroundColor: "#4CAF50" }]} onPress={() => { onConfirm(selected); onClose(); }}>
            <Text style={{ color: "white" }}>Confirmar ({selected.length})</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  item: { paddingVertical: 12, borderBottomWidth: 1, borderColor: "#eee", flexDirection: "row", justifyContent: "space-between" },
  btn: { padding: 12, borderRadius: 6, backgroundColor: "#eee", minWidth: 120, alignItems: "center" }
});
