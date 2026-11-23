import { Text, View } from 'react-native';
import { ui } from '../constants/theme';

export default function DiscoverScreen() {
  return (
    <View style={ui.page}>
      <Text style={ui.title}>Keşfet</Text>
      <Text style={ui.muted}>Oyun kataloğunda arama 10. haftada eklenecek.</Text>
    </View>
  );
}
