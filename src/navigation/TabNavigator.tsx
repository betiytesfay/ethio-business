import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';
import { HomeScreen } from '../screens/HomeScreen';
import { GuidesScreen } from '../screens/GuidesScreen';
import { ResourcesScreen } from '../screens/ResourcesScreen';
import { AboutScreen } from '../screens/AboutScreen';
import { THEME } from '../constants/theme';

const Tab = createBottomTabNavigator();

export const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: THEME.colors.accent,
        tabBarInactiveTintColor: '#94a3b8',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#f1f5f9',
          borderTopWidth: 1,
          height: Platform.OS === 'web' ? 62 : 66,
          paddingBottom: Platform.OS === 'web' ? 8 : 10,
          paddingTop: 8,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 12,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: 2,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: any = 'home';

          if (route.name === 'HomeTab') {
            iconName = focused ? 'business' : 'business-outline';
          } else if (route.name === 'GuidesTab') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'ResourcesTab') {
            iconName = focused ? 'wallet' : 'wallet-outline';
          } else if (route.name === 'SavedTab') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ tabBarLabel: 'ማምረቻዎች' }}
      />
      <Tab.Screen
        name="GuidesTab"
        component={GuidesScreen}
        options={{ tabBarLabel: 'መመሪያዎች' }}
      />
      <Tab.Screen
        name="ResourcesTab"
        component={ResourcesScreen}
        options={{ tabBarLabel: 'ተቋማት' }}
      />
      <Tab.Screen
        name="SavedTab"
        component={AboutScreen}
        options={{ tabBarLabel: 'የተቀመጡ' }}
      />
    </Tab.Navigator>
  );
};
