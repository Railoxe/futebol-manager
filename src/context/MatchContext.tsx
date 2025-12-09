import React, { createContext, useContext, useEffect, useState } from "react";
import { Match } from "../types/match";
import { storage } from "../services/storage";

type MatchContextData = {
  matches: Match[];
  addMatch: (teamA: string, teamB: string, date: string, players?: string[]) => void;
  removeMatch: (id: string) => void;
  updateScore: (id: string, scoreA: number, scoreB: number) => void;
  finalizeMatch: (id: string) => void;
  addPlayersToMatch: (id: string, playerIds: string[]) => void;
  getMatchById: (id: string) => Match | undefined;
  reload: () => Promise<void>;
};

const MatchContext = createContext<MatchContextData | undefined>(undefined);

const genId = () => `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

export const MatchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [matches, setMatches] = useState<Match[]>([]);

  useEffect(() => {
    (async () => {
      const loaded = await storage.loadMatches();
      setMatches(loaded);
    })();
  }, []);

  useEffect(() => {
    storage.saveMatches(matches).catch(console.error);
  }, [matches]);

  const addMatch = (teamA: string, teamB: string, date: string, players: string[] = []) => {
    const m: Match = { id: genId(), teamA, teamB, date, players, scoreA: 0, scoreB: 0, finished: false };
    setMatches(prev => [m, ...prev]);
  };

  const removeMatch = (id: string) => {
    setMatches(prev => prev.filter(m => m.id !== id));
  };

  const updateScore = (id: string, scoreA: number, scoreB: number) => {
    setMatches(prev => prev.map(m => m.id === id && !m.finished ? { ...m, scoreA, scoreB } : m));
  };

  const finalizeMatch = (id: string) => {
    setMatches(prev => prev.map(m => m.id === id ? { ...m, finished: true } : m));
  };

  const addPlayersToMatch = (id: string, playerIds: string[]) => {
    setMatches(prev => prev.map(m => m.id === id ? { ...m, players: Array.from(new Set([...m.players, ...playerIds])) } : m));
  };

  const getMatchById = (id: string) => matches.find(m => m.id === id);

  const reload = async () => {
    const loaded = await storage.loadMatches();
    setMatches(loaded);
  };

  return <MatchContext.Provider value={{ matches, addMatch, removeMatch, updateScore, finalizeMatch, addPlayersToMatch, getMatchById, reload }}>{children}</MatchContext.Provider>;
};

export const useMatches = () => {
  const ctx = useContext(MatchContext);
  if (!ctx) throw new Error("useMatches must be used within MatchProvider");
  return ctx;
};
