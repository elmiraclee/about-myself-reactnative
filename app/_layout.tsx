import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';

import {
  RobotoCondensed_400Regular,
  RobotoCondensed_700Bold,
} from '@expo-google-fonts/roboto-condensed';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'RobotoCondensed-Regular': RobotoCondensed_400Regular,
    'RobotoCondensed-Bold': RobotoCondensed_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}