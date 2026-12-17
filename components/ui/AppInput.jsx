import { useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  icon, // название иконки Ionicons, например 'mail-outline'
  isPassword = false,
  keyboardType,
  multiline = false,
  numberOfLines = 1,
  ...restProps
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const borderAnim = useRef(new Animated.Value(0)).current;

  // плавно меняем цвет рамки: 0 = обычная, 1 = в фокусе
  const animateBorder = (toValue) => {
    Animated.timing(borderAnim, { toValue, duration: 180, useNativeDriver: false }).start();
  };

  const handleFocus = () => {
    setIsFocused(true);
    animateBorder(1);
  };

  const handleBlur = () => {
    setIsFocused(false);
    animateBorder(0);
  };

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.BORDER, colors.PRIMARY],
  });

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}

      <Animated.View
        style={[
          styles.box,
          { borderColor: error ? colors.ERROR : borderColor },
          multiline && { minHeight: numberOfLines * 22 + 24, alignItems: 'flex-start' },
        ]}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={isFocused ? colors.PRIMARY : colors.TEXT_MUTED}
            style={styles.icon}
          />
        )}

        <TextInput
          {...restProps}
          style={[styles.input, multiline && { textAlignVertical: 'top', paddingTop: 12 }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.TEXT_MUTED}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          secureTextEntry={isPassword && secureTextEntry}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        {isPassword && (
          <Pressable onPress={() => setSecureTextEntry(!secureTextEntry)}>
            <Ionicons
              name={secureTextEntry ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.TEXT_MUTED}
            />
          </Pressable>
        )}
      </Animated.View>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.TEXT_MUTED,
    marginBottom: 6,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    backgroundColor: colors.SURFACE,
    paddingHorizontal: 14,
  },
  icon: { marginRight: 10 },
  input: { flex: 1, minHeight: 50, fontSize: 15, color: colors.TEXT },
  error: { fontSize: 12, color: colors.ERROR, marginTop: 4 },
});
