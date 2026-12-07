import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.content}>
        <View style={styles.logoBox}>
          <Text style={styles.logo}>C</Text>
        </View>

        <Text style={styles.brand}>CLIPZO</Text>
        <Text style={styles.tagline}>Your Videos, Our Creativity</Text>

        <View style={styles.line} />

        <Text style={styles.heading}>Create Something Amazing</Text>
        <Text style={styles.kannada}>
          ನಿಮ್ಮ ವಿಡಿಯೋಗಳಿಗೆ ವೃತ್ತಿಪರ ಎಡಿಟಿಂಗ್
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎬 Video Editing</Text>
          <Text style={styles.cardText}>
            Professional video editing services
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>✨ Smart AI Matching</Text>
          <Text style={styles.cardText}>
            Find the right video editor for your needs
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>💬 Connect & Create</Text>
          <Text style={styles.cardText}>
            Chat with editors and manage your orders
          </Text>
        </View>

        <Text style={styles.footer}>
          Made for Creators ❤️
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D1A',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logoBox: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: '#6C63FF',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 4,
  },
  tagline: {
    color: '#A5A9C5',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
  },
  line: {
    height: 2,
    backgroundColor: '#6C63FF',
    marginVertical: 26,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  kannada: {
    color: '#B8B9D0',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 22,
  },
  card: {
    backgroundColor: '#171D32',
    borderRadius: 16,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#292F4B',
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  cardText: {
    color: '#A5A9C5',
    fontSize: 13,
    marginTop: 7,
  },
  footer: {
    color: '#777D9B',
    textAlign: 'center',
    marginTop: 22,
  },
});
