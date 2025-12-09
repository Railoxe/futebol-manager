import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { PlayerItem } from "../components/PlayerItem";
import { usePlayers } from "../context/PlayerContext";

export const PlayersScreen: React.FC = () => {
  const { players, addPlayer, removePlayer } = usePlayers();
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");

  const onAdd = () => {
    if (!name.trim()) return;
    addPlayer(name.trim(), position.trim() || "—");
    setName("");
    setPosition("");
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={styles.title}>Jogadores</Text>

        <View style={styles.form}>
          <TextInput placeholder="Nome" value={name} onChangeText={setName} style={styles.input} />
          <TextInput placeholder="Posição" value={position} onChangeText={setPosition} style={styles.input} />
          <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
            <Text style={{ color: "white" }}>Adicionar</Text>
          </TouchableOpacity>
        </View>

        <FlatList data={players} keyExtractor={p => p.id} renderItem={({ item }) => (
          <PlayerItem player={item} onRemove={removePlayer} />
        )} ListEmptyComponent={<Text style={{ marginTop: 20 }}>Nenhum jogador cadastrado.</Text>} />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  form: { marginBottom: 16 },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, borderRadius: 6, marginBottom: 8 },
  addBtn: { backgroundColor: "#2196F3", padding: 12, borderRadius: 6, alignItems: "center" }
});
