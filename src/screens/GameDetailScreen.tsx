import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, Text, View } from 'react-native';
import { ui } from '../constants/theme';
import { useGames } from '../context/GameContext';
import type { StackParams } from '../navigation/types';

export default function GameDetailScreen({ route }: NativeStackScreenProps<StackParams, 'GameDetail'>) {
  const { games } = useGames();
  const game = games.find(item => item.id === route.params.gameId);

  return (
    <ScrollView contentContainerStyle={ui.page}>
      {game ? (
        <View style={ui.card}>
          <Text style={ui.title}>{game.title}</Text>
          <Text style={ui.text}>Platform: {game.platform}</Text>
          <Text style={ui.text}>Durum: {game.status}</Text>
        </View>
      ) : <Text style={ui.muted}>Oyun bulunamadı.</Text>}
    </ScrollView>
  );
}
