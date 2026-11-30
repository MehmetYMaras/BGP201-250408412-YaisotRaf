import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import LibraryScreen from '../screens/LibraryScreen';
import DiscoverScreen from '../screens/DiscoverScreen';
import WishlistScreen from '../screens/WishlistScreen';
import { View } from 'react-native';
import type { TabParams } from './types';

const Tab = createBottomTabNavigator<TabParams>();

type IconProps = { color: string; size: number };

function LibraryIcon({ color, size }: IconProps) {
  return (
    <View style={{ width: size, height: size, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 2 }}>
      {[0, 1, 2].map(book => (
        <View key={book} style={{ width: 5, height: 16, borderWidth: 1.5, borderColor: color, borderRadius: 1 }} />
      ))}
    </View>
  );
}

function SearchIcon({ color, size }: IconProps) {
  return (
    <View style={{ width: size, height: size }}>
      <View style={{ position: 'absolute', left: 3, top: 3, width: 13, height: 13, borderRadius: 7, borderWidth: 2, borderColor: color }} />
      <View style={{ position: 'absolute', left: 13, top: 16, width: 8, height: 2, borderRadius: 1, backgroundColor: color, transform: [{ rotate: '45deg' }] }} />
    </View>
  );
}

function WishlistIcon({ color, size }: IconProps) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 13, height: 17, borderWidth: 2, borderColor: color, borderRadius: 2, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
        <View style={{ width: 5, height: 1, backgroundColor: color }} />
        <View style={{ width: 5, height: 1, backgroundColor: color }} />
      </View>
    </View>
  );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator initialRouteName="Library" screenOptions={{ headerTitleAlign: 'left' }}>
      <Tab.Screen name="Library" component={LibraryScreen} options={{ tabBarIcon: props => <LibraryIcon {...props} />, title: 'Kütüphanem', headerTitle: 'YaisotRaf' }} />
      <Tab.Screen name="Discover" component={DiscoverScreen} options={{ tabBarIcon: props => <SearchIcon {...props} />, title: 'Keşfet' }} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} options={{ tabBarIcon: props => <WishlistIcon {...props} />, title: 'İstek Listem' }} />
    </Tab.Navigator>
  );
}
