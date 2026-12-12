import { Stack, Redirect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';

import { useAuth } from '../../context/AuthContext';
import { Yukleniyor } from '../../components/UI';

export default function AuthLayout() {
  const { user, loading, registering } = useAuth();

  if (loading) return <Yukleniyor />;

  if (user && !registering) {
    return <Redirect href="/dashboard" />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
}
