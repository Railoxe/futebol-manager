import AsyncStorage from "@react-native-async-storage/async-storage";
import { Player } from "../types/player";
import { Match } from "../types/match";

const PLAYERS_KEY = "@app_players_v1";
const MATCHES_KEY = "@app_matches_v1";

export const storage = {
  async savePlayers(players: Player[]) {
    await AsyncStorage.setItem(PLAYERS_KEY, JSON.stringify(players));
  },
  async loadPlayers(): Promise<Player[]> {
    const raw = await AsyncStorage.getItem(PLAYERS_KEY);
    return raw ? JSON.parse(raw) as Player[] : [];
  },
  async saveMatches(matches: Match[]) {
    await AsyncStorage.setItem(MATCHES_KEY, JSON.stringify(matches));
  },
  async loadMatches(): Promise<Match[]> {
    const raw = await AsyncStorage.getItem(MATCHES_KEY);
    return raw ? JSON.parse(raw) as Match[] : [];
  }
};
