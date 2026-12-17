import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

const STATUS_CONFIG = {
  pending: { label: 'Новая', color: colors.INFO, background: colors.INFO_SOFT },
  in_progress: { label: 'В процессе', color: colors.WARNING, background: colors.WARNING_SOFT },
  completed: { label: 'Выполнена', color: colors.SUCCESS, background: colors.SUCCESS_SOFT },
  cancelled: { label: 'Пропущена', color: colors.ERROR, background: colors.ERROR_SOFT },
};

// служебная функция: по статусу возвращает цвета и название
export function getStatusConfig(status) {
  return STATUS_CONFIG[status] || { label: status, color: colors.TEXT_MUTED, background: colors.BORDER };
}

export default function StatusBadge({ status }) {
  const config = getStatusConfig(status);

  return (
    <View style={[styles.badge, { backgroundColor: config.background }]}>
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <Text style={[styles.text, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100, // pill-форма
  },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  text: { fontSize: 11, fontWeight: '700' },
});
