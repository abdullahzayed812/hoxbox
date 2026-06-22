/**
 * HOXBOX - Licenses Screen
 * Open Source Licenses and Attributions
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';

const OPEN_SOURCE_LICENSES = [
  {
    name: 'React Native',
    version: '0.73.x',
    license: 'MIT License',
    description: 'A framework for building native apps using React',
    url: 'https://reactnative.dev/',
  },
  {
    name: 'React Navigation',
    version: '6.x',
    license: 'MIT License',
    description: 'Routing and navigation for React Native apps',
    url: 'https://reactnavigation.org/',
  },
  {
    name: 'React Native MMKV',
    version: '2.x',
    license: 'MIT License',
    description: 'Fast, encrypted key-value storage',
    url: 'https://github.com/mrousavy/react-native-mmkv',
  },
  {
    name: 'React Native Video',
    version: '5.x',
    license: 'MIT License',
    description: 'A Video component for React Native',
    url: 'https://github.com/react-native-video/react-native-video',
  },
  {
    name: 'React Native Reanimated',
    version: '3.x',
    license: 'MIT License',
    description: 'Performant, thread-safe animations',
    url: 'https://docs.swmansion.com/react-native-reanimated/',
  },
  {
    name: 'React Native Gesture Handler',
    version: '2.x',
    license: 'MIT License',
    description: 'Native touch handling system',
    url: 'https://docs.swmansion.com/react-native-gesture-handler/',
  },
  {
    name: 'Axios',
    version: '1.6.x',
    license: 'MIT License',
    description: 'Promise based HTTP client',
    url: 'https://axios-http.com/',
  },
  {
    name: 'Zustand',
    version: '4.x',
    license: 'MIT License',
    description: 'Bear necessities for state management',
    url: 'https://zustand-demo.pmnd.rs/',
  },
  {
    name: 'date-fns',
    version: '3.x',
    license: 'MIT License',
    description: 'Modern JavaScript date utility library',
    url: 'https://date-fns.org/',
  },
  {
    name: 'React Native Safe Area Context',
    version: '4.x',
    license: 'MIT License',
    description: 'Handle safe area insets',
    url: 'https://github.com/th3rdwave/react-native-safe-area-context',
  },
  {
    name: 'React Native Screens',
    version: '3.x',
    license: 'MIT License',
    description: 'Native navigation primitives',
    url: 'https://github.com/software-mansion/react-native-screens',
  },
  {
    name: 'React Native SVG',
    version: '15.x',
    license: 'MIT License',
    description: 'SVG library for React Native',
    url: 'https://github.com/software-mansion/react-native-svg',
  },
];

export const LicensesScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { world } = useWorldEngine();

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Open Source Licenses</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Introduction */}
        <View style={styles.intro}>
          <Text style={styles.introTitle}>Third-Party Software</Text>
          <Text style={styles.introText}>
            HOXBOX uses the following open source software packages. 
            We are grateful to the developers of these projects.
          </Text>
        </View>

        {/* License List */}
        {OPEN_SOURCE_LICENSES.map((lib, index) => (
          <View 
            key={index} 
            style={[styles.licenseCard, { backgroundColor: world.colors.card }]}
          >
            <View style={styles.licenseHeader}>
              <Text style={styles.libName}>{lib.name}</Text>
              <View style={styles.licenseBadge}>
                <Text style={styles.licenseText}>{lib.license}</Text>
              </View>
            </View>
            
            <Text style={styles.libVersion}>v{lib.version}</Text>
            <Text style={styles.libDescription}>{lib.description}</Text>
            <Text style={styles.libUrl}>{lib.url}</Text>
          </View>
        ))}

        {/* MIT License Text */}
        <View style={styles.mitSection}>
          <Text style={styles.mitTitle}>MIT License Notice</Text>
          <Text style={styles.mitText}>
            Permission is hereby granted, free of charge, to any person obtaining a copy 
            of this software and associated documentation files (the "Software"), to deal 
            in the Software without restriction, including without limitation the rights 
            to use, copy, modify, merge, publish, distribute, sublicense, and/or sell 
            copies of the Software, and to permit persons to whom the Software is 
            furnished to do so, subject to the following conditions:
          </Text>
          <Text style={styles.mitText}>
            The above copyright notice and this permission notice shall be included in all 
            copies or substantial portions of the Software.
          </Text>
          <Text style={styles.mitText}>
            THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR 
            IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, 
            FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
          </Text>
        </View>

        {/* Contact */}
        <View style={styles.contact}>
          <Text style={styles.contactText}>
            For questions about these licenses, contact: legal@hoxbox.com
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 48, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  backButton: { fontSize: 24, color: '#FFFFFF' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  content: { flex: 1, padding: 20 },
  intro: { marginBottom: 24 },
  introTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  introText: { fontSize: 14, color: '#94a3b8', lineHeight: 22 },
  licenseCard: { padding: 16, borderRadius: 12, marginBottom: 12 },
  licenseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  libName: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', flex: 1 },
  licenseBadge: { backgroundColor: '#3b82f620', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  licenseText: { fontSize: 10, color: '#3b82f6', fontWeight: '600' },
  libVersion: { fontSize: 12, color: '#94a3b8', marginBottom: 8 },
  libDescription: { fontSize: 14, color: '#cbd5e1', lineHeight: 20, marginBottom: 8 },
  libUrl: { fontSize: 12, color: '#3b82f6' },
  mitSection: { marginTop: 24, marginBottom: 24, backgroundColor: '#1e293b', padding: 16, borderRadius: 12 },
  mitTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 12 },
  mitText: { fontSize: 12, color: '#94a3b8', lineHeight: 18, marginBottom: 12 },
  contact: { alignItems: 'center', paddingVertical: 20 },
  contactText: { fontSize: 14, color: '#94a3b8' },
});

export default LicensesScreen;