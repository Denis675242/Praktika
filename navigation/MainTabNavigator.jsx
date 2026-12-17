import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

import TodayScreen from '../screens/TodayScreen';
import ProgressScreen from '../screens/ProgressScreen';
import RemindersScreen from '../screens/RemindersScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        animation: 'shift',
        tabBarActiveTintColor: colors.PRIMARY,
        tabBarInactiveTintColor: colors.TEXT_MUTED,
        tabBarStyle: {
          height: 64,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: colors.CARD,
          borderTopWidth: 1,
          borderTopColor: colors.BORDER,
          elevation: 8, // тень на Android
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Today') iconName = focused ? 'calendar' : 'calendar-outline';
          if (route.name === 'Progress') iconName = focused ? 'stats-chart' : 'stats-chart-outline';
          if (route.name === 'Reminders') iconName = focused ? 'notifications' : 'notifications-outline';
          if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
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