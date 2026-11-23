import { useRef, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, Text, TextInput } from 'react-native';
import OptionPicker from '../components/OptionPicker';
import { COLORS, ui } from '../constants/theme';
import { useGames } from '../context/GameContext';
import type { StackParams } from '../navigation/types';
import { PLATFORMS, STATUSES, type GameDraft } from '../types';
import { validateTitle } from '../utils/validation';

export default function AddGameScreen({ navigation }: NativeStackScreenProps<StackParams, 'AddGame'>) {
  const { addGame } = useGames();
  const input = useRef<TextInput>(null);
  const saved = useRef(false);
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState<GameDraft['platform']>('PC');
  const [status, setStatus] = useState<GameDraft['status']>('Başlamadım');
  const [attempted, setAttempted] = useState(false);
  const error = attempted ? validateTitle(title) : null;

  function save() {
    if (saved.current) return;
    setAttempted(true);
    if (validateTitle(title)) {
      input.current?.focus();
      return;
    }
    saved.current = true;
    addGame({ title: title.trim(), platform, status });
    navigation.goBack();
  }

  return (
    <ScrollView contentContainerStyle={ui.page} keyboardShouldPersistTaps="handled">
      <Text style={ui.text}>Oyun adı</Text>
      <TextInput
        ref={input}
        accessibilityLabel="Oyun adı"
        placeholder="Örn. Baldur’s Gate 3"
        placeholderTextColor={COLORS.muted}
        style={[ui.text, ui.input]}
        value={title}
        onChangeText={setTitle}
      />
      {error && <Text accessibilityRole="alert" style={[ui.muted, ui.error]}>{error}</Text>}
      <OptionPicker<GameDraft['platform']> label="Platform" options={PLATFORMS} value={platform} onChange={setPlatform} />
      <OptionPicker<GameDraft['status']> label="Oynama durumu" options={STATUSES} value={status} onChange={setStatus} />
      <Pressable accessibilityRole="button" style={ui.button} onPress={save}>
        <Text style={ui.buttonText}>Kaydet</Text>
      </Pressable>
    </ScrollView>
  );
}
