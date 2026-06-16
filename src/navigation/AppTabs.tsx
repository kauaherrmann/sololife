import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { AchievementsScreen, EvolutionScreen, HomeScreen, MissionsScreen, ProfileScreen } from '@/features';
import { colors } from '@/theme/colors';

export type RootTabParamList = {
  Home: undefined;
  Missions: undefined;
  Evolution: undefined;
  Achievements: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

function TabLabel({ text, focused }: { text: string; focused: boolean }) {
  return (
    <Text
      style={{
        color: focused ? colors.blue : colors.textSecondary,
        fontSize: 11,
        fontWeight: focused ? '700' : '500',
      }}
    >
      {text}
    </Text>
  );
}

export function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bgSecondary,
          borderTopColor: colors.border,
          height: 66,
          paddingBottom: 8,
          paddingTop: 8,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel text="Home" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Missions"
        component={MissionsScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel text="Missoes" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Evolution"
        component={EvolutionScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel text="Evolucao" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Achievements"
        component={AchievementsScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel text="Conquistas" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel text="Perfil" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}