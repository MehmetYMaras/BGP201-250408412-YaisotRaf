import { createContext, useContext, useRef, useState, type PropsWithChildren } from 'react';
import type { Game, GameDraft } from '../types';

const GameContext = createContext<{ games: Game[]; addGame: (draft: GameDraft) => void } | null>(null);

export function GameProvider({ children }: PropsWithChildren) {
  const [games, setGames] = useState<Game[]>([]);
  const nextId = useRef(0);

  function addGame(draft: GameDraft) {
    const game = { ...draft, id: String(++nextId.current) };
    setGames(previous => [game, ...previous]);
  }

  return <GameContext.Provider value={{ games, addGame }}>{children}</GameContext.Provider>;
}

export function useGames() {
  const value = useContext(GameContext);
  if (!value) throw new Error('GameProvider gerekli.');
  return value;
}
