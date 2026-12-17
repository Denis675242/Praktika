import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default function AppCard({ children, onPress, style }) {
  // с onPress карточка становится нажимаемой
  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.75} onPress={onPress} style={[styles.card, style]}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.SURFACE,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.BORDER,
    padding: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2, // тень на Android
  },
});
