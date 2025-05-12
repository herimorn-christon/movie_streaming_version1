import { View, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';

export default function Index() {
  // Redirect to the tabs navigation
  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});