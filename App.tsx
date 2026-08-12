import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/state/AppContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { AppLock } from './src/ui/AppLock';

function Root() {
  const { ready, error, palette } = useApp();

  if (error) {
    return (
      <View style={[styles.center, { backgroundColor: palette.bg }]}>
        <Text style={{ color: palette.danger, fontSize: 16, fontWeight: '700' }}>
          Datenbankfehler
        </Text>
        <Text style={{ color: palette.textMuted, marginTop: 8, textAlign: 'center' }}>
          {error}
        </Text>
      </View>
    );
  }

  if (!ready) {
    return (
      <View style={[styles.center, { backgroundColor: palette.bg }]}>
        <ActivityIndicator color={palette.primary} size="large" />
        <Text style={{ color: palette.textMuted, marginTop: 12 }}>Fitnesmania startet …</Text>
      </View>
    );
  }

  return (
    <>
      <StatusBar style={palette.dark ? 'light' : 'dark'} />
      <AppLock>
        <RootNavigator />
      </AppLock>
    </>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          <Root />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
});
