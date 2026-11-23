import { Text, View } from 'react-native';
import { ui } from '../constants/theme';

export default function WishlistScreen() {
  return (
    <View style={ui.page}>
      <Text style={ui.title}>İstek Listem</Text>
      <Text style={ui.muted}>Almak istediğin oyunları burada takip edebileceksin.</Text>
    </View>
  );
}
