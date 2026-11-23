import { Pressable, Text, View } from 'react-native';
import { ui } from '../constants/theme';

type Props<T extends string> = { label: string; options: readonly T[]; value: T; onChange: (value: T) => void };

export default function OptionPicker<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    <View style={ui.group}>
      <Text style={ui.text}>{label}</Text>
      <View style={ui.row}>
        {options.map(option => (
          <Pressable
            key={option}
            accessibilityRole="radio"
            accessibilityState={{ checked: value === option }}
            style={value === option ? ui.button : ui.option}
            onPress={() => onChange(option)}
          >
            <Text style={value === option ? ui.buttonText : ui.text}>{option}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
