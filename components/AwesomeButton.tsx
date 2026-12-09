import { ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

export type AwesomeButtonColors = { bg: string; border: string; text: string };

type ButtonVariant = 'primary' | 'secondary' | 'default';

type AwesomeButtonProps = {
  onPress?: () => void;
  children: ReactNode;
  variant?: ButtonVariant;
  colors?: AwesomeButtonColors;
  style?: StyleProp<ViewStyle>;
};

const VARIANT_STYLES: Record<ButtonVariant, AwesomeButtonColors> = {
  primary: { bg: '#2f6fed', border: '#1d4db3', text: '#ffffff' },
  secondary: { bg: '#f5b800', border: '#b38300', text: '#1a1a1a' },
  default: { bg: '#e6e8ec', border: '#aeb4be', text: '#1a1a1a' },
};

const PRESS_DEPTH = 4;

/**
 * Lightweight 3D-styled Pressable button replacing react-native-really-awesome-button.
 * Keeps outer wrapper height constant so pressing never triggers a layout jump.
 */
export function AwesomeButton({
  onPress,
  children,
  variant = 'default',
  colors,
  style,
}: AwesomeButtonProps) {
  const palette = colors ?? VARIANT_STYLES[variant];

  return (
    <View style={[styles.wrapper, { backgroundColor: palette.border }, style]}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.face,
          {
            backgroundColor: palette.bg,
            borderColor: palette.border,
            transform: [{ translateY: pressed ? PRESS_DEPTH : 0 }],
          },
        ]}
      >
        <Text style={[styles.label, { color: palette.text }]}>{children}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 8,
    paddingBottom: PRESS_DEPTH,
  },
  face: {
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
