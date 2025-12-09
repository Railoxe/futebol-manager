import React, { createContext, useContext, useEffect, useState } from "react";
import { Player } from "../types/player";
import { storage } from "../services/storage";

type PlayerContextData = {
  players: Player[];
  addPlayer: (name: string, position: string) => void;
  removePlayer: (id: string) => void;
  getPlayerById: (id: string) => Player | undefined;
  reload: () => Promise<void>;
};

const PlayerContext = createContext<PlayerContextData | undefined>(undefined);

const genId = () => `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    (async () => {
      const loaded = await storage.loadPlayers();
      setPlayers(loaded);
    })();
  }, []);

  useEffect(() => {
    storage.savePlayers(players).catch(console.error);
  }, [players]);

  const addPlayer = (name: string, position: string) => {
    const p: Player = { id: genId(), name, position };
    setPlayers(prev => [p, ...prev]);
  };

  const removePlayer = (id: string) => {
    setPlayers(prev => prev.filter(p => p.id !== id));
  };

  const getPlayerById = (id: string) => players.find(p => p.id === id);

  const reload = async () => {
    const loaded = await storage.loadPlayers();
    setPlayers(loaded);
  };

  return <PlayerContext.Provider value={{ players, addPlayer, removePlayer, getPlayerById, reload }}>{children}</PlayerContext.Provider>;
};

export const usePlayers = () => {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayers must be used within PlayerProvider");
  return ctx;
};
