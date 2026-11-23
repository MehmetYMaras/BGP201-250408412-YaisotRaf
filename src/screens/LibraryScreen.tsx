import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Pressable, Text, View } from 'react-native';
import { ui } from '../constants/theme';
import { useGames } from '../context/GameContext';
import type { StackParams, TabParams } from '../navigation/types';

type Props = CompositeScreenProps<BottomTabScreenProps<TabParams, 'Library'>, NativeStackScreenProps<StackParams>>;

export default function LibraryScreen({ navigation }: Props) {
  const { games } = useGames();

  return (
    <FlatList
      data={games}
      keyExtractor={game => game.id}
      contentContainerStyle={ui.page}
      ListHeaderComponent={
        <View style={ui.group}>
          <Text style={ui.title}>YaisotRaf</Text>
          <Text style={ui.muted}>{games.length} oyun</Text>
          <Pressable accessibilityRole="button" style={ui.button} onPress={() => navigation.navigate('AddGame')}>
            <Text style={ui.buttonText}>Oyun Ekle</Text>
          </Pressable>
        </View>
      }
      ListEmptyComponent={<Text style={ui.muted}>İlk oyununu ekleyerek kütüphaneni oluştur.</Text>}
      renderItem={({ item }) => (
        <Pressable accessibilityRole="button" style={ui.card} onPress={() => navigation.navigate('GameDetail', { gameId: item.id })}>
          <Text style={ui.text}>{item.title}</Text>
          <Text style={ui.muted}>{item.platform} · {item.status}</Text>
        </Pressable>
      )}
    />
  );
}
