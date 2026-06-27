/**
 * HOXBOX - SETTINGS SCREEN
 * Complete Settings with all options
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldTheme } from '../../util/useWorldTheme';
import { useAuthStore } from '../../stores/authStore';
import { CinematicCard, CinematicButton } from '../../components/CinematicKit';

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  type: 'toggle' | 'navigation' | 'action';
  value?: boolean;
  onPress?: () => void;
}

const WORLD_OPTIONS = [
  { id: 'classic', name: 'Classic', emoji: '🎭', color: '#E50914', description: 'Timeless dramas for everyone' },
  { id: 'boy', name: 'Boy Universe', emoji: '🦸', color: '#00BFFF', description: 'Epic hero adventures' },
  { id: 'girl', name: 'Girl Universe', emoji: '✨', color: '#FF69B4', description: 'Magical kawaii dreams' },
  { id: 'femboy', name: 'Femboy Universe', emoji: '😺', color: '#B388FF', description: 'Playful neon vibes' },
];

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const world = useWorldTheme();
  const worldType = useAuthStore(s => s.world);
  const setWorld = useAuthStore(s => s.setWorld);
  
  const [notifications, setNotifications] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [highQuality, setHighQuality] = useState(true);
  const [downloadWifi, setDownloadWifi] = useState(true);
  const [cinematicEffects, setCinematicEffects] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showWorldModal, setShowWorldModal] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'WorldSelect' }],
          });
        }},
      ]
    );
  };

  const handleWorldChange = (worldId: string) => {
    setWorld(worldId as any);
    setShowWorldModal(false);
    Alert.alert('World Changed', `You are now in ${WORLD_OPTIONS.find(w => w.id === worldId)?.name}`);
  };

  const accountSettings: SettingItem[] = [
    { id: '1', title: 'Edit Profile', subtitle: 'Change your avatar and username', icon: '👤', type: 'navigation' },
    { id: '2', title: 'Change Password', subtitle: 'Update your password', icon: '🔒', type: 'navigation' },
    { id: '3', title: 'Linked Accounts', subtitle: 'Connect social accounts', icon: '🔗', type: 'navigation' },
    { id: '18', title: 'Delete Account', subtitle: 'Permanently delete your account', icon: '🗑️', type: 'navigation', onPress: () => navigation.navigate('DataDeletion') },
  ];

  const playbackSettings: SettingItem[] = [
    { id: '4', title: 'Auto-play Next Episode', subtitle: 'Automatically play the next episode', icon: '▶️', type: 'toggle', value: autoPlay, onPress: () => setAutoPlay(!autoPlay) },
    { id: '5', title: 'High Quality Video', subtitle: 'Stream in 1080p when available', icon: '🎥', type: 'toggle', value: highQuality, onPress: () => setHighQuality(!highQuality) },
    { id: '6', title: 'Download on WiFi Only', subtitle: 'Save mobile data', icon: '📶', type: 'toggle', value: downloadWifi, onPress: () => setDownloadWifi(!downloadWifi) },
  ];

  const experienceSettings: SettingItem[] = [
    { id: '7', title: 'Cinematic Effects', subtitle: 'Vignette, glow, and more', icon: '✨', type: 'toggle', value: cinematicEffects, onPress: () => setCinematicEffects(!cinematicEffects) },
    { id: '8', title: 'Sound Effects', subtitle: 'UI sounds and feedback', icon: '🔊', type: 'toggle', value: soundEnabled, onPress: () => setSoundEnabled(!soundEnabled) },
    { id: '9', title: 'Push Notifications', subtitle: 'New episodes and updates', icon: '🔔', type: 'toggle', value: notifications, onPress: () => setNotifications(!notifications) },
  ];

  const worldSettings: SettingItem[] = [
    { id: '10', title: 'Current World', subtitle: WORLD_OPTIONS.find(w => w.id === worldType)?.emoji + ' ' + WORLD_OPTIONS.find(w => w.id === worldType)?.name, icon: '🌍', type: 'navigation', onPress: () => setShowWorldModal(true) },
  ];

  const supportSettings: SettingItem[] = [
    { id: '11', title: 'Help Center', subtitle: 'FAQs and guides', icon: '❓', type: 'navigation' },
    { id: '12', title: 'Contact Us', subtitle: 'Get in touch with support', icon: '💬', type: 'navigation' },
    { id: '13', title: 'Report a Bug', subtitle: 'Help us improve', icon: '🐛', type: 'navigation' },
  ];

  const legalSettings: SettingItem[] = [
    { id: '14', title: 'Terms of Service', icon: '📄', type: 'navigation', onPress: () => navigation.navigate('TermsOfService') },
    { id: '15', title: 'Privacy Policy', icon: '🔐', type: 'navigation', onPress: () => navigation.navigate('PrivacyPolicy') },
    { id: '16', title: 'Licenses', icon: '📋', type: 'navigation', onPress: () => navigation.navigate('Licenses') },
    { id: '17', title: 'Contact Us', icon: '💬', type: 'navigation', onPress: () => navigation.navigate('ContactUs') },
  ];

  const renderSettingItem = (item: SettingItem) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.settingItem, { backgroundColor: world.colors.card }]}
      onPress={item.type !== 'toggle' ? item.onPress : undefined}
      disabled={item.type === 'toggle'}
    >
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{item.icon}</Text>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{item.title}</Text>
          {item.subtitle && <Text style={styles.settingSubtitle}>{item.subtitle}</Text>}
        </View>
      </View>
      {item.type === 'toggle' ? (
        <Switch
          value={item.value}
          onValueChange={item.onPress}
          trackColor={{ false: '#333333', true: world.theme.primary }}
          thumbColor="#FFFFFF"
        />
      ) : (
        <Text style={styles.settingArrow}>→</Text>
      )}
    </TouchableOpacity>
  );

  const renderSection = (title: string, items: SettingItem[]) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <CinematicCard style={[styles.sectionContent, { borderColor: world.theme.glass }]}>
        {items.map(renderSettingItem)}
      </CinematicCard>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderSection('Account', accountSettings)}
        {renderSection('Playback', playbackSettings)}
        {renderSection('Experience', experienceSettings)}
        {renderSection('World', worldSettings)}
        {renderSection('Support', supportSettings)}
        {renderSection('Legal', legalSettings)}
        
        {/* Version */}
        <View style={styles.versionSection}>
          <Text style={styles.versionText}>HOXBOX v1.0.0</Text>
          <Text style={styles.versionSubtext}>Entertainment Coins Edition</Text>
        </View>

        {/* Logout */}
        <CinematicButton
          label="Logout"
          accent="#FF3B30"
          onPress={handleLogout}
          style={[styles.logoutButton, { alignSelf: 'center', width: '90%' }]}
          textStyle={styles.logoutText}
        />

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* World Selection Modal */}
      <Modal
        visible={showWorldModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowWorldModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: world.colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Your World</Text>
              <TouchableOpacity onPress={() => setShowWorldModal(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            {WORLD_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.worldOption,
                  worldType === option.id && { backgroundColor: option.color + '20', borderColor: option.color }
                ]}
                onPress={() => handleWorldChange(option.id)}
              >
                <View style={[styles.worldIcon, { backgroundColor: option.color + '20' }]}>
                  <Text style={styles.worldEmoji}>{option.emoji}</Text>
                </View>
                <View style={styles.worldInfo}>
                  <Text style={[styles.worldName, { color: option.color }]}>{option.name}</Text>
                  <Text style={styles.worldDesc}>{option.description}</Text>
                </View>
                {worldType === option.id && (
                  <Text style={[styles.worldCheck, { color: option.color }]}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
};

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 48,
  },
  backButton: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888888',
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sectionContent: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  modalClose: {
    fontSize: 24,
    color: '#888888',
    padding: 8,
  },
  worldOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  worldIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  worldEmoji: {
    fontSize: 24,
  },
  worldInfo: {
    flex: 1,
  },
  worldName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  worldDesc: {
    fontSize: 12,
    color: '#888888',
  },
  worldCheck: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 1,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#888888',
  },
  versionSection: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  versionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  versionSubtext: {
    fontSize: 12,
    color: '#888888',
  },
  logoutButton: {
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default SettingsScreen;