import { View, Text, Button, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function NewHabitScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Новая привычка</Text>
      <Button title="Назад" color={colors.main} onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  title: { fontSize: 24, marginBottom: 20 },
});
