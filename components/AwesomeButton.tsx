import { ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'default';

type AwesomeButtonProps = {
  onPress?: () => void;
  children: ReactNode;
  variant?: ButtonVariant;
  style?: StyleProp<ViewStyle>;
};

const VARIANT_STYLES: Record<ButtonVariant, { bg: string; border: string; text: string }> = {
  primary: { bg: '#2f6fed', border: '#1d4db3', text: '#ffffff' },
  secondary: { bg: '#f5b800', border: '#b38300', text: '#1a1a1a' },
  default: { bg: '#e6e8ec', border: '#aeb4be', text: '#1a1a1a' },
};

/**
 * Lightweight 3D-styled Pressable button replacing react-native-really-awesome-button.
 */
export function AwesomeButton({
  onPress,
  children,
  variant = 'default',
  style,
}: AwesomeButtonProps) {
  const palette = VARIANT_STYLES[variant];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border,
          borderBottomWidth: pressed ? 2 : 5,
          transform: [{ translateY: pressed ? 3 : 0 }],
        },
        style,
      ]}
    >
      <Text style={[styles.label, { color: palette.text }]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
  },
});
