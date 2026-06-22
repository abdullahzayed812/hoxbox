/**
 * HOXBOX - Data Deletion Request Screen
 * Compliant with GDPR Article 17 - Right to Erasure
 * Compliant with CCPA Section 1798.105
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';
import { useAuthStore } from '../../stores/authStore';
import { api } from '../../lib/api';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV({ id: 'hoxbox-auth' });

export const DataDeletionScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { world } = useWorldEngine();
  const { user, logout } = useAuthStore();

  const [email, setEmail] = useState(user?.email || '');
  const [reason, setReason] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [loading, setLoading] = useState(false);

  const isValid = confirmation.toLowerCase() === 'delete' && email.length > 0;

  const handleDeleteRequest = async () => {
    if (!isValid) {
      Alert.alert('Error', 'Please fill in all fields correctly');
      return;
    }

    Alert.alert(
      '⚠️ Final Confirmation',
      'This action will permanently delete:\n\n• Your account and profile\n• All viewing history and progress\n• HOXBOX Coins (no refund)\n• All personal data\n\nThis cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Forever',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            try {
              // Send deletion request to backend
              await api.delete('/users/me', {
                data: { reason }
              });

              // Clear local storage
              storage.clearAll();

              // Logout user
              logout();

              Alert.alert(
                'Request Submitted',
                'Your data deletion request has been submitted. Your data will be permanently deleted within 30 days as required by law.',
                [{ text: 'OK', onPress: () => navigation.reset({ index: 0, routes: [{ name: 'WorldSelect' }] }) }]
              );
            } catch (error) {
              Alert.alert('Error', 'Failed to submit deletion request. Please try again.');
            } finally {
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delete My Data</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Warning Banner */}
        <View style={styles.warningBanner}>
          <Text style={styles.warningIcon}>⚠️</Text>
          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>This is Permanent</Text>
            <Text style={styles.warningText}>
              Account deletion cannot be undone. All your data will be permanently removed.
            </Text>
          </View>
        </View>

        {/* What Will Be Deleted */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What Will Be Deleted:</Text>
          <View style={styles.list}>
            {[
              '👤 Account and profile information',
              '📊 Viewing history and watch progress',
              '💰 HOXBOX Coins (no refund)',
              '📋 Quest progress and achievements',
              '❤️ Favorites and watchlist',
              '💬 Comments and interactions',
              '🔔 Notification preferences',
              '📧 Email and contact information',
            ].map((item, index) => (
              <Text key={index} style={styles.listItem}>{item}</Text>
            ))}
          </View>
        </View>

        {/* What We Retain */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What We May Retain (Legal Requirement):</Text>
          <View style={styles.list}>
            {[
              '📝 Transaction records (up to 7 years per tax law)',
              '⚖️ Legal compliance records',
              '🔒 Security incident logs',
            ].map((item, index) => (
              <Text key={index} style={styles.listItemMuted}>{item}</Text>
            ))}
          </View>
        </View>

        {/* Deletion Timeline */}
        <View style={styles.timelineBox}>
          <Text style={styles.timelineTitle}>⏱️ Deletion Timeline</Text>
          <Text style={styles.timelineText}>
            Your data will be permanently deleted within 30 days as required by GDPR Article 17. 
            You will receive a confirmation email when deletion is complete.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.formTitle}>Deletion Request Form</Text>

          {/* Email */}
          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            placeholderTextColor="#6b7280"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Reason */}
          <Text style={styles.label}>Reason for Deletion (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={reason}
            onChangeText={setReason}
            placeholder="Help us improve by sharing why you're leaving..."
            placeholderTextColor="#6b7280"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          {/* Confirmation */}
          <Text style={styles.label}>Type "DELETE" to confirm *</Text>
          <TextInput
            style={styles.input}
            value={confirmation}
            onChangeText={(text) => setConfirmation(text.toLowerCase())}
            placeholder="DELETE"
            placeholderTextColor="#6b7280"
            autoCapitalize="none"
          />

          {/* Submit */}
          <TouchableOpacity
            style={[styles.deleteButton, { opacity: isValid ? 1 : 0.5 }]}
            onPress={handleDeleteRequest}
            disabled={!isValid || loading}
          >
            <Text style={styles.deleteButtonText}>
              {loading ? 'Submitting...' : 'Request Account Deletion'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Alternative */}
        <View style={styles.alternative}>
          <Text style={styles.alternativeTitle}>Prefer to keep your account?</Text>
          <Text style={styles.alternativeText}>
            Instead of deleting, you can:
          </Text>
          <TouchableOpacity
            style={[styles.alternativeButton, { borderColor: world.theme.primary }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={[styles.alternativeButtonText, { color: world.theme.primary }]}>
              Reset Watch History Only
            </Text>
          </TouchableOpacity>
        </View>

        {/* Contact */}
        <View style={styles.contact}>
          <Text style={styles.contactTitle}>Questions about data deletion?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ContactUs')}>
            <Text style={[styles.contactLink, { color: world.theme.primary }]}>
              Contact Privacy Team →
            </Text>
          </TouchableOpacity>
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
  warningBanner: { flexDirection: 'row', backgroundColor: '#ef444420', padding: 16, borderRadius: 12, marginBottom: 24, borderLeftWidth: 4, borderLeftColor: '#ef4444' },
  warningIcon: { fontSize: 32, marginRight: 12 },
  warningContent: { flex: 1 },
  warningTitle: { fontSize: 16, fontWeight: 'bold', color: '#ef4444', marginBottom: 4 },
  warningText: { fontSize: 14, color: '#fca5a5', lineHeight: 20 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 12 },
  list: { gap: 8 },
  listItem: { fontSize: 14, color: '#cbd5e1', lineHeight: 20 },
  listItemMuted: { fontSize: 14, color: '#94a3b8', lineHeight: 20 },
  timelineBox: { backgroundColor: '#3b82f620', padding: 16, borderRadius: 12, marginBottom: 24, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  timelineTitle: { fontSize: 14, fontWeight: 'bold', color: '#3b82f6', marginBottom: 8 },
  timelineText: { fontSize: 14, color: '#93c5fd', lineHeight: 20 },
  form: { backgroundColor: '#1e293b', padding: 20, borderRadius: 16, marginBottom: 24 },
  formTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#FFFFFF', marginBottom: 8 },
  input: { backgroundColor: '#0f172a', borderRadius: 12, padding: 16, fontSize: 16, color: '#FFFFFF', marginBottom: 16, borderWidth: 1, borderColor: '#334155' },
  textArea: { minHeight: 100 },
  deleteButton: { backgroundColor: '#ef4444', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  deleteButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  alternative: { backgroundColor: '#1e293b', padding: 20, borderRadius: 16, marginBottom: 24 },
  alternativeTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  alternativeText: { fontSize: 14, color: '#94a3b8', marginBottom: 16 },
  alternativeButton: { paddingVertical: 12, borderRadius: 12, alignItems: 'center', borderWidth: 2 },
  alternativeButtonText: { fontSize: 14, fontWeight: '600' },
  contact: { alignItems: 'center', marginBottom: 24 },
  contactTitle: { fontSize: 14, color: '#94a3b8', marginBottom: 8 },
  contactLink: { fontSize: 14, fontWeight: '600' },
});

export default DataDeletionScreen;