import React from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.outerContainer}>
        <View style={styles.mobileShell}>
          <StatusBar style="light" backgroundColor="#14365c" />
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#0b192c',
    width: '100%',
    ...(Platform.OS === 'web'
      ? {
          height: '100vh' as any,
          overflow: 'hidden' as any,
          overflowX: 'hidden' as any,
          display: 'flex' as any,
        }
      : {}),
  },
  mobileShell: {
    flex: 1,
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#f8fafc',
    overflow: 'hidden',
    ...(Platform.OS === 'web'
      ? {
          margin: '0 auto' as any, // Safe CSS centering without flex clipping
          height: '100vh' as any,
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.08)' as any,
        }
      : {}),
  },
});
