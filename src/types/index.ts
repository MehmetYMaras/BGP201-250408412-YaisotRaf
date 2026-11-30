export const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'] as const;
export const STATUSES = ['Başlamadım', 'Oynuyorum', 'Bitirdim'] as const;

export type GameDraft = {
  title: string;
  platform: (typeof PLATFORMS)[number];
  status: (typeof STATUSES)[number];
};

export type Game = GameDraft & { id: string };

export type DiscoverGame = { id: string; title: string; rank: number };

export type SteamAppSearchResult = { appid: string; name: string };
