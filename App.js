import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { colors } from './constants/colors';
import AppNavigator from './navigation/AppNavigator';

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.BACKGROUND,
    primary: colors.PRIMARY,
  },
};

export default function App() {
  return (
    <NavigationContainer theme={MyTheme}>
      <AppNavigator />
    </NavigationContainer>
  );
}
