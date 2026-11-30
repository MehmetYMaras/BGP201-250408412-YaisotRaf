import type { DiscoverGame, SteamAppSearchResult } from '../types';

const PAGE_SIZE = 5;
const CHART_PAGE_SIZE = 25;
const MAX_RANK = 100;
const HEADERS = { 'Cache-Control': 'no-cache' };

const HTML_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&quot;': '"',
  '&#39;': "'",
  '&lt;': '<',
  '&gt;': '>',
};

async function getSteamTitle(game: DiscoverGame): Promise<DiscoverGame> {
  const response = await fetch(
    `https://steamcommunity.com/actions/SearchApps/${encodeURIComponent(game.title)}`,
    { headers: HEADERS },
  );
  if (!response.ok) throw new Error(`Steam Community HTTP ${response.status}`);

  const apps: SteamAppSearchResult[] = await response.json();
  const match = apps.find((app) => app.appid === game.id);
  return match ? { ...game, title: match.name } : game;
}

export async function fetchDiscoverGames(page: number): Promise<{
  games: DiscoverGame[];
  nextPage: number;
}> {
  const start = page * PAGE_SIZE;
  const chartPage = Math.floor(start / CHART_PAGE_SIZE) + 1;
  const url = chartPage === 1 ? 'https://steamcharts.com/top' : `https://steamcharts.com/top/p.${chartPage}`;
  const response = await fetch(url, { headers: HEADERS });
  if (!response.ok) throw new Error(`Steam Charts HTTP ${response.status}`);

  const html = await response.text();
  const rows = html.matchAll(/<td>\s*(\d+)\.\s*<\/td>\s*<td class="game-name left">\s*<a href="\/app\/(\d+)">([^<]+)<\/a>/g);
  const ranking = Array.from(rows, ([, rank, id, title]) => ({
    rank: Number(rank),
    id,
    title: title.trim().replace(/&(?:amp|quot|#39|lt|gt);/g, (entity) => HTML_ENTITIES[entity]),
  }));
  if (ranking.length === 0) throw new Error('Steam Charts sıralaması okunamadı.');

  const selection = ranking.filter(({ rank }) => rank > start && rank <= start + PAGE_SIZE);
  return {
    games: await Promise.all(selection.map(getSteamTitle)),
    nextPage: start + PAGE_SIZE < MAX_RANK && selection.length === PAGE_SIZE ? page + 1 : 0,
  };
}
