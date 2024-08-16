import { Stack } from 'expo-router';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { IS_DEVELOPMENT } from '@env';
import DevTools from '../components/devTools';
import { UserProvider } from '../context/userProvider';
import { AuthProvider } from '../context/authProvider';

export default function HomeLayout() {
  let [fontsLoaded, fontError] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }
  return (
    <UserProvider>
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false }} />
        {/* {IS_DEVELOPMENT === '1' && <DevTools />} */}
      </AuthProvider>
    </UserProvider>
  );
}
