import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';

export default function Home() {
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Welcome to the Travel Guide App</Text>
      <Text style={{ color: theme.text, marginBottom: 20 }}>
        Current Theme: {isDark ? 'Dark' : 'Light'}
      </Text>

      <Button title="Toggle Theme" color={theme.primary} onPress={toggleTheme} />
      <View style={{ height: 10 }} />
      <Button title="Go to Profile" color={theme.primary} onPress={() => router.push('/profile')} />
      <View style={{ height: 10 }} />
      <Button title="Go to Settings" color={theme.primary} onPress={() => router.push('/settings')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});
