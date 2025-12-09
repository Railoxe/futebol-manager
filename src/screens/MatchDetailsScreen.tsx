import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from "react-native";
import { useMatches } from "../context/MatchContext";
import { usePlayers } from "../context/PlayerContext";
import { PlayerSelector } from "../components/PlayerSelector";
import { RouteProp, useRoute } from "@react-navigation/native";

type RouteParams = {
  matchId: string;
};

export const MatchDetailsScreen: React.FC = () => {
  const route = useRoute<RouteProp<Record<string, RouteParams>, string>>();
  const matchId = (route.params as any)?.matchId as string | undefined;

  const { getMatchById, updateScore, finalizeMatch, addPlayersToMatch } = useMatches();
  const { players } = usePlayers();

  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [selectorOpen, setSelectorOpen] = useState(false);

  const match = matchId ? getMatchById(matchId) : undefined;

  useEffect(() => {
    if (match) {
      setScoreA(match.scoreA);
      setScoreB(match.scoreB);
    }
  }, [match?.scoreA, match?.scoreB]);

  if (!match) {
    return (
      <View style={{ flex: 1, padding: 16 }}>
        <Text>Partida não encontrada.</Text>
      </View>
    );
  }

  const incrementA = () => !match.finished && setScoreA(prev => prev + 1);
  const decrementA = () => !match.finished && setScoreA(prev => Math.max(0, prev - 1));
  const incrementB = () => !match.finished && setScoreB(prev => prev + 1);
  const decrementB = () => !match.finished && setScoreB(prev => Math.max(0, prev - 1));

  const onSaveScore = () => {
    if (match.finished) {
      Alert.alert("Partida finalizada", "Não é possível alterar o placar de uma partida finalizada.");
      return;
    }
    updateScore(match.id, scoreA, scoreB);
    Alert.alert("Salvo", "Placar atualizado.");
  };

  const onFinalize = () => {
    if (match.finished) return;
    Alert.alert("Finalizar partida", "Deseja finalizar esta partida?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Finalizar", style: "destructive", onPress: () => finalizeMatch(match.id) }
    ]);
  };

  const onConfirmPlayers = (ids: string[]) => {
    addPlayersToMatch(match.id, ids);
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={styles.title}>{match.teamA} x {match.teamB}</Text>
      <Text style={{ color: "#666", marginBottom: 12 }}>{new Date(match.date).toLocaleString()}</Text>

      <View style={styles.scoreRow}>
        <View style={styles.scoreBox}>
          <Text style={styles.team}>{match.teamA}</Text>
          <Text style={styles.score}>{scoreA}</Text>
          <View style={styles.controls}>
            <TouchableOpacity style={styles.controlBtn} onPress={incrementA}><Text>+</Text></TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn} onPress={decrementA}><Text>-</Text></TouchableOpacity>
          </View>
        </View>

        <View style={styles.scoreBox}>
          <Text style={styles.team}>{match.teamB}</Text>
          <Text style={styles.score}>{scoreB}</Text>
          <View style={styles.controls}>
            <TouchableOpacity style={styles.controlBtn} onPress={incrementB}><Text>+</Text></TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn} onPress={decrementB}><Text>-</Text></TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 12 }}>
        <TouchableOpacity style={styles.btn} onPress={onSaveScore}><Text>Salvar Placar</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: match.finished ? "#999" : "#d9534f" }]} onPress={onFinalize}>
          <Text style={{ color: "white" }}>{match.finished ? "Finalizada" : "Finalizar"}</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 12 }}>
        <Text style={{ fontWeight: "700", marginBottom: 8 }}>Jogadores da partida ({match.players.length})</Text>
        <FlatList
          data={match.players}
          keyExtractor={id => id}
          renderItem={({ item }) => {
            const p = players.find(pp => pp.id === item);
            return <Text style={{ paddingVertical: 6 }}>{p ? `${p.name} — ${p.position}` : "Jogador removido"}</Text>;
          }}
          ListEmptyComponent={<Text>Nenhum jogador selecionado.</Text>}
        />
      </View>

      <TouchableOpacity style={[styles.btn, { marginTop: 12 }]} onPress={() => setSelectorOpen(true)}>
        <Text>Adicionar / Selecionar Jogadores</Text>
      </TouchableOpacity>

      <PlayerSelector visible={selectorOpen} players={players} initialSelected={match.players} onConfirm={onConfirmPlayers} onClose={() => setSelectorOpen(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: "700" },
  scoreRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  scoreBox: { width: "48%", padding: 12, borderWidth: 1, borderColor: "#ddd", borderRadius: 6, alignItems: "center" },
  team: { fontWeight: "700", marginBottom: 8 },
  score: { fontSize: 32, fontWeight: "800" },
  controls: { flexDirection: "row", marginTop: 8 },
  controlBtn: { padding: 8, borderRadius: 6, backgroundColor: "#eee", marginHorizontal: 6 },
  btn: { padding: 12, borderRadius: 6, backgroundColor: "#eee", alignItems: "center" }
});
