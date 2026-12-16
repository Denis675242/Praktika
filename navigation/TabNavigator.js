import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

import TodayScreen from '../screens/TodayScreen';
import ProgressScreen from '../screens/ProgressScreen';
import RemindersScreen from '../screens/RemindersScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // отключаем стандартную шапку
        tabBarActiveTintColor: colors.main,
        tabBarInactiveTintColor: colors.inactive,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Today') iconName = 'calendar-outline';
          if (route.name === 'Progress') iconName = 'stats-chart-outline';
          if (route.name === 'Reminders') iconName = 'notifications-outline';
          if (route.name === 'Profile') iconName = 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Today" component={TodayScreen} options={{ title: 'Сегодня' }} />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: 'Прогресс' }} />
      <Tab.Screen name="Reminders" component={RemindersScreen} options={{ title: 'Сигналы' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профиль' }} />
    </Tab.Navigator>
  );
}
