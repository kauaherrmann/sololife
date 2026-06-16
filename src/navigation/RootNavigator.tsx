import { ActivityIndicator, View } from 'react-native';
import { AuthStack } from '@/navigation/AuthStack';
import { AppTabs } from '@/navigation/AppTabs';
import { useAuth } from '@/features';
import { colors } from '@/theme/colors';

export function RootNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.bgPrimary,
        }}
      >
        <ActivityIndicator size="large" color={colors.blue} />
      </View>
    );
  }

  return isAuthenticated ? <AppTabs /> : <AuthStack />;
}
