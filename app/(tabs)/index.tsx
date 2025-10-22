import React from 'react';
import {
  View,
  Text,
  Button,
  TouchableOpacity,
  Pressable,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Image } from 'expo-image';
import * as WebBrowser from 'expo-web-browser';

export default function Index() {
  return (
    <View style={styles.wrapper}>
      {/* 🎨 Formas geométricas no fundo */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />
      <View style={styles.square1} />
      <View style={styles.square2} />
      <View style={styles.triangle} />
      <View style={styles.rect1} />
      <View style={styles.rect2} />

      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source="https://github.com/joaovitor101.png"
          style={styles.avatar}
        />

        <Text style={styles.name}>João Vitor Kusaka</Text>

        <View style={styles.buttonWrapper}>
          <Button
            title="GitHub"
            color="#1d1d1d"
            onPress={() =>
              WebBrowser.openBrowserAsync('https://github.com/joaovitor101')
            }
          />
        </View>

        <TouchableOpacity
          style={styles.touchable}
          onPress={() => Alert.alert('Você tocou no TouchableOpacity!')}
        >
          <Text style={styles.touchableText}>TouchableOpacity</Text>
        </TouchableOpacity>

        <Pressable
          style={({ pressed }) => [
            styles.pressable,
            { backgroundColor: pressed ? '#1565C0' : '#1976D2' },
          ]}
          onPress={() => Alert.alert('Você pressionou o Pressable!')}
        >
          <Text style={styles.pressableText}>Pressable</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  container: {
    padding: 32,
    alignItems: 'center',
    gap: 20,
    minHeight: '100%',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: 40,
  },
  name: {
    fontSize: 28,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  buttonWrapper: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
  touchable: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    width: '100%',
  },
  touchableText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  pressable: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    width: '100%',
  },
  pressableText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },

  // 🎨 Formas geométricas
  circle1: {
    position: 'absolute',
    top: -60,
    left: -60,
    width: 160,
    height: 160,
    backgroundColor: '#1976D220',
    borderRadius: 80,
  },
  circle2: {
    position: 'absolute',
    bottom: -80,
    right: -50,
    width: 200,
    height: 200,
    backgroundColor: '#4CAF5020',
    borderRadius: 100,
  },
  square1: {
    position: 'absolute',
    top: 180,
    right: -40,
    width: 100,
    height: 100,
    backgroundColor: '#1d1d1d10',
    transform: [{ rotate: '15deg' }],
  },
  square2: {
    position: 'absolute',
    bottom: 100,
    left: -30,
    width: 80,
    height: 80,
    backgroundColor: '#FF980020',
    transform: [{ rotate: '-10deg' }],
  },
  triangle: {
    position: 'absolute',
    top: 300,
    left: 50,
    width: 0,
    height: 0,
    borderLeftWidth: 40,
    borderRightWidth: 40,
    borderBottomWidth: 70,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#E91E6320',
  },
  rect1: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 140,
    height: 30,
    backgroundColor: '#FFC10720',
    transform: [{ rotate: '25deg' }],
  },
  rect2: {
    position: 'absolute',
    bottom: 40,
    left: 60,
    width: 100,
    height: 20,
    backgroundColor: '#9C27B020',
    transform: [{ rotate: '-20deg' }],
  },
});
