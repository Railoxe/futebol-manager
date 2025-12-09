import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useMatches } from "../context/MatchContext";
import { usePlayers } from "../context/PlayerContext";
import { MatchItem } from "../components/MatchItem";
import { PlayerSelector } from "../components/PlayerSelector";
import { useNavigation } from "@react-navigation/native";

export const MatchesScreen: React.FC = () => {
  const { matches, addMatch, removeMatch } = useMatches();
  const { players } = usePlayers();
  const navigation = useNavigation<any>();

  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [date, setDate] = useState(new Date().toISOString());
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);

  const onCreate = () => {
    if (!teamA.trim() || !teamB.trim()) return;
    addMatch(teamA.trim(), teamB.trim(), date, selectedPlayers);
    setTeamA("");
    setTeamB("");
    setSelectedPlayers([]);
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={styles.title}>Partidas</Text>

      <TextInput placeholder="Time A" value={teamA} onChangeText={setTeamA} style={styles.input} />
      <TextInput placeholder="Time B" value={teamB} onChangeText={setTeamB} style={styles.input} />
      <TextInput placeholder="Data (ISO)" value={date} onChangeText={setDate} style={styles.input} />

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 8 }}>
        <TouchableOpacity style={styles.btn} onPress={() => setSelectorOpen(true)}>
          <Text>Selecionar Jogadores ({selectedPlayers.length})</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: "#4CAF50" }]} onPress={onCreate}>
          <Text style={{ color: "white" }}>Criar Partida</Text>
        </TouchableOpacity>
      </View>

      <FlatList data={matches} keyExtractor={m => m.id} renderItem={({ item }) => (
        <MatchItem match={item} onOpen={(id) => navigation.navigate("MatchDetails", { matchId: id })} onRemove={removeMatch} />
      )} ListEmptyComponent={<Text style={{ marginTop: 20 }}>Nenhuma partida criada.</Text>} />

      <PlayerSelector
        visible={selectorOpen}
        players={players}
        initialSelected={selectedPlayers}
        onClose={() => setSelectorOpen(false)}
        onConfirm={(ids) => setSelectedPlayers(ids)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, borderRadius: 6, marginBottom: 8 },
  btn: { padding: 12, borderRadius: 6, backgroundColor: "#eee", alignItems: "center" }
});
