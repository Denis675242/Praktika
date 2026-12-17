import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

const VARIANT_STYLES = {
  primary: { background: colors.PRIMARY, border: colors.PRIMARY, text: '#FFFFFF' },
  secondary: { background: colors.PRIMARY_SOFT, border: colors.PRIMARY_SOFT, text: colors.PRIMARY },
  outline: { background: 'transparent', border: colors.PRIMARY, text: colors.PRIMARY },
  danger: { background: colors.ERROR, border: colors.ERROR, text: '#FFFFFF' },
};

const SIZE_STYLES = {
  sm: { height: 40, fontSize: 13, iconSize: 16 },
  md: { height: 52, fontSize: 15, iconSize: 18 },
  lg: { height: 60, fontSize: 17, iconSize: 20 },
};

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon, // название иконки Ionicons, например 'add'
  style,
}) {
  const v = VARIANT_STYLES[variant];
  const s = SIZE_STYLES[size];
  const blocked = disabled || loading;

  const handlePress = () => {
    if (!blocked && onPress) onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={blocked}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: v.background, borderColor: v.border, height: s.height },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} />
      ) : (
        <>
          {leftIcon && <Ionicons name={leftIcon} size={s.iconSize} color={v.text} style={styles.icon} />}
          <Text style={{ color: v.text, fontSize: s.fontSize, fontWeight: '700' }}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.5 },
  icon: { marginRight: 8 },
});