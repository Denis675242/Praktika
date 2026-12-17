import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import AppButton from './AppButton';

export default function AppModal({
  visible,
  onClose,
  title,
  message,
  confirmText = 'Подтвердить',
  cancelText = 'Отмена',
  onConfirm,
  danger = false,
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.root}>
        {/* клик по затемнению закрывает окно */}
        <Pressable style={[StyleSheet.absoluteFill, styles.backdrop]} onPress={onClose} />

        <View style={styles.box}>
          <Text style={styles.title}>{title}</Text>
          {message && <Text style={styles.message}>{message}</Text>}

          <View style={styles.buttons}>
            <AppButton title={cancelText} variant="outline" onPress={onClose} style={styles.button} />
            <AppButton
              title={confirmText}
              variant={danger ? 'danger' : 'primary'}
              onPress={onConfirm}
              style={styles.button}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', padding: 24 },
  backdrop: { backgroundColor: 'rgba(0,0,0,0.5)' },
  box: { backgroundColor: colors.SURFACE, borderRadius: 20, padding: 20 },
  title: { fontSize: 18, fontWeight: '700', color: colors.TEXT, marginBottom: 8 },
  message: { fontSize: 14, color: colors.TEXT_MUTED, marginBottom: 20 },
  buttons: { flexDirection: 'row', gap: 10 },
  button: { flex: 1 },
});

