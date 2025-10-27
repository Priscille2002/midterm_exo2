import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';

export default function Settings() {
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.text, { color: theme.text, fontSize: 18, marginBottom: 20 }]}>
        Settings
      </Text>
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.text, { color: theme.text }]}>Notification: ON</Text>
        <Text style={[styles.text, { color: theme.text }]}>Location Access: OFF</Text>
        <Text style={[styles.text, { color: theme.text }]}>Language: English</Text>
      </View>
      <Text style={{ color: theme.text, marginVertical: 10 }}>Current Theme: {isDark ? 'Dark' : 'Light'}</Text>
      <Button title="Toggle Theme" color={theme.primary} onPress={toggleTheme} />
      <View style={{ height: 10 }} />
      <Button title="Back" color={theme.primary} onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: { padding: 20, borderRadius: 10, marginBottom: 20 },
  text: { fontSize: 16, marginBottom: 5 },
});
