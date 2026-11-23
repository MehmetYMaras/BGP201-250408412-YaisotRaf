import { StatusBar } from 'react-native';
import { GameProvider } from './src/context/GameContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <GameProvider>
      <StatusBar barStyle="light-content" />
      <AppNavigator />
    </GameProvider>
  );
}
