import { View, Text, Button, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function TodayScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Сегодня</Text>
      <Button title="Новая привычка" color={colors.main} onPress={() => navigation.navigate('NewHabit')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  title: { fontSize: 24, marginBottom: 20 },
});
