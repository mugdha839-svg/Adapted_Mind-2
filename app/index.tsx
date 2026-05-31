/**
 * App Index — Entry redirect
 */
import { Redirect } from 'expo-router';
import { useAuthStore } from '../src/stores/useAuthStore';

export default function Index() {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  if (!user) {
    return <Redirect href="/(auth)/role-select" />;
  }

  return <Redirect href={`/(${user.role})/dashboard` as any} />;
}
