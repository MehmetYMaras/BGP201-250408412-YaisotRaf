import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NAV_THEME } from '../constants/theme';
import AddGameScreen from '../screens/AddGameScreen';
import GameDetailScreen from '../screens/GameDetailScreen';
import TabNavigator from './TabNavigator';
import type { StackParams } from './types';

const Stack = createNativeStackNavigator<StackParams>();

export default function AppNavigator() {
  return (
    <NavigationContainer theme={NAV_THEME}>
      <Stack.Navigator>
        <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="AddGame" component={AddGameScreen} options={{ title: 'Oyun Ekle' }} />
        <Stack.Screen name="GameDetail" component={GameDetailScreen} options={{ title: 'Oyun Detayı' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
