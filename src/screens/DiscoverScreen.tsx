import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { COLORS, ui } from '../constants/theme';
import { fetchDiscoverGames } from '../services/discoverGames';
import type { DiscoverGame } from '../types';

export default function DiscoverScreen() {
  const [games, setGames] = useState<DiscoverGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [nextPage, setNextPage] = useState(0);
  const requestInProgress = useRef(false);
  const requestedPage = useRef(0);

  const loadGames = useCallback(async (page: number) => {
    if (requestInProgress.current) return;
    requestInProgress.current = true;
    requestedPage.current = page;
    setLoading(true);
    setHasError(false);

    try {
      const result = await fetchDiscoverGames(page);
      setGames(result.games);
      setNextPage(result.nextPage);
    } catch {
      setHasError(true);
    } finally {
      requestInProgress.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGames(0);
  }, [loadGames]);

  return (
    <ScrollView contentContainerStyle={ui.page}>
      {loading && (
        <View style={ui.group} accessibilityRole="progressbar">
          <ActivityIndicator color={COLORS.accent} />
          <Text style={ui.muted}>Oyunlar yükleniyor…</Text>
        </View>
      )}

      {hasError && (
        <View style={ui.group}>
          <Text style={ui.error} accessibilityRole="alert">Oyunlar yüklenemedi.</Text>
          <Pressable style={ui.button} onPress={() => void loadGames(requestedPage.current)}>
            <Text style={ui.buttonText}>Tekrar dene</Text>
          </Pressable>
        </View>
      )}

      {!loading && !hasError && games.length === 0 && (
        <Text style={ui.muted}>Gösterilecek oyun bulunamadı.</Text>
      )}

      {!loading &&
        games.map((game) => (
          <View key={game.id} style={ui.card}>
            <Text style={ui.text}>{game.title}</Text>
          </View>
        ))}

      {!loading && !hasError && games.length > 0 && (
        <Pressable accessibilityRole="button" style={ui.button} onPress={() => void loadGames(nextPage)}>
          <Text style={ui.buttonText}>Yenile</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}
