import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Match } from "../types/match";

type Props = {
  match: Match;
  onOpen: (id: string) => void;
  onRemove: (id: string) => void;
};

export const MatchItem: React.FC<Props> = ({ match, onOpen, onRemove }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={{ flex: 1 }} onPress={() => onOpen(match.id)}>
        <Text style={styles.teams}>{match.teamA} x {match.teamB}</Text>
        <Text style={styles.date}>{new Date(match.date).toLocaleString()}</Text>
        <Text style={styles.score}>{match.scoreA} - {match.scoreB} {match.finished ? "(Final)" : ""}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.removeBtn} onPress={() => onRemove(match.id)}>
        <Text style={{ color: "white" }}>Remover</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderColor: "#eee", padding: 12 },
  teams: { fontSize: 16, fontWeight: "700" },
  date: { fontSize: 12, color: "#666" },
  score: { fontSize: 14, marginTop: 6 },
  removeBtn: { backgroundColor: "#d9534f", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, marginLeft: 8 }
});
