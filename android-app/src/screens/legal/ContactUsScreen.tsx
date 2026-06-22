/**
 * HOXBOX - Contact Us Screen
 * Legal & Privacy Contact Information
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';

export const ContactUsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { world } = useWorldEngine();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('general');

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    // In production, this would send to backend
    Alert.alert(
      'Message Sent',
      'Thank you for contacting us. We will respond within 24-48 business hours.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const categories = [
    { id: 'general', label: 'General Inquiry', icon: '💬' },
    { id: 'privacy', label: 'Privacy Concern', icon: '🔒' },
    { id: 'account', label: 'Account Issue', icon: '👤' },
    { id: 'billing', label: 'Billing & Payments', icon: '💳' },
    { id: 'technical', label: 'Technical Support', icon: '🔧' },
    { id: 'legal', label: 'Legal Matter', icon: '⚖️' },
    { id: 'feedback', label: 'Feedback', icon: '💡' },
    { id: 'partnership', label: 'Partnership', icon: '🤝' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact Us</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Contact Cards */}
        <View style={styles.quickContact}>
          <TouchableOpacity style={[styles.contactCard, { backgroundColor: world.colors.card }]}>
            <Text style={styles.contactIcon}>📧</Text>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>support@hoxbox.com</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.contactCard, { backgroundColor: world.colors.card }]}>
            <Text style={styles.contactIcon}>🌐</Text>
            <Text style={styles.contactLabel}>Website</Text>
            <Text style={styles.contactValue}>www.hoxbox.com</Text>
          </TouchableOpacity>
        </View>

        {/* Response Time */}
        <View style={styles.responseBox}>
          <Text style={styles.responseIcon}>⏱️</Text>
          <View>
            <Text style={styles.responseTitle}>Response Time</Text>
            <Text style={styles.responseText}>24-48 business hours</Text>
          </View>
        </View>

        {/* Contact Form */}
        <View style={styles.form}>
          <Text style={styles.formTitle}>Send us a message</Text>

          {/* Category */}
          <Text style={styles.label}>Category *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  category === cat.id && { backgroundColor: world.theme.primary }
                ]}
                onPress={() => setCategory(cat.id)}
              >
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                <Text style={[styles.categoryText, category === cat.id && { color: '#fff' }]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Name */}
          <Text style={styles.label}>Name *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor="#6b7280"
          />

          {/* Email */}
          <Text style={styles.label}>Email *</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            placeholderTextColor="#6b7280"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Subject */}
          <Text style={styles.label}>Subject</Text>
          <TextInput
            style={styles.input}
            value={subject}
            onChangeText={setSubject}
            placeholder="Brief description"
            placeholderTextColor="#6b7280"
          />

          {/* Message */}
          <Text style={styles.label}>Message *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={message}
            onChangeText={setMessage}
            placeholder="How can we help you?"
            placeholderTextColor="#6b7280"
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />

          {/* Submit Button */}
          <TouchableOpacity
            style={[styles.submitButton, { backgroundColor: world.theme.primary }]}
            onPress={handleSubmit}
          >
            <Text style={styles.submitText}>Send Message</Text>
          </TouchableOpacity>
        </View>

        {/* Legal Contact */}
        <View style={[styles.legalSection, { backgroundColor: world.colors.card }]}>
          <Text style={styles.legalTitle}>⚖️ Legal & Privacy Inquiries</Text>
          <Text style={styles.legalText}>
            For privacy concerns, data requests, or legal matters, please contact:
          </Text>
          <View style={styles.legalContact}>
            <Text style={styles.legalEmail}>📧 privacy@hoxbox.com</Text>
            <Text style={styles.legalEmail}>📧 legal@hoxbox.com</Text>
          </View>
        </View>

        {/* Address */}
        <View style={styles.addressSection}>
          <Text style={styles.addressTitle}>📍 Corporate Headquarters</Text>
          <Text style={styles.addressText}>
            HOXBOX Inc.{'\n'}
            123 Entertainment Avenue{'\n'}
            San Francisco, CA 94105{'\n'}
            United States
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
  quickContact: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  contactCard: { flex: 1, padding: 16, borderRadius: 12, alignItems: 'center' },
  contactIcon: { fontSize: 32, marginBottom: 8 },
  contactLabel: { fontSize: 12, color: '#888888', marginBottom: 4 },
  contactValue: { fontSize: 12, color: '#FFFFFF', fontWeight: '600' },
  responseBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#22c55e20', padding: 16, borderRadius: 12, marginBottom: 24 },
  responseIcon: { fontSize: 32, marginRight: 12 },
  responseTitle: { fontSize: 14, fontWeight: 'bold', color: '#22c55e' },
  responseText: { fontSize: 13, color: '#94a3b8' },
  form: { marginBottom: 24 },
  formTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#FFFFFF', marginBottom: 8 },
  categoryScroll: { marginBottom: 16 },
  categoryChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#1e293b', borderRadius: 20, marginRight: 8 },
  categoryIcon: { fontSize: 14, marginRight: 6 },
  categoryText: { fontSize: 12, color: '#cbd5e1' },
  input: { backgroundColor: '#1e293b', borderRadius: 12, padding: 16, fontSize: 16, color: '#FFFFFF', marginBottom: 16 },
  textArea: { minHeight: 120 },
  submitButton: { paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  submitText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  legalSection: { padding: 16, borderRadius: 12, marginBottom: 16 },
  legalTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  legalText: { fontSize: 14, color: '#94a3b8', marginBottom: 12 },
  legalContact: { gap: 8 },
  legalEmail: { fontSize: 14, color: '#3b82f6', fontWeight: '600' },
  addressSection: { marginBottom: 24 },
  addressTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  addressText: { fontSize: 14, color: '#94a3b8', lineHeight: 22 },
});

export default ContactUsScreen;