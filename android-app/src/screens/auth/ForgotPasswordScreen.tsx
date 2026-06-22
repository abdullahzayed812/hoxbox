/**
 * HOXBOX - Forgot Password Screen
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';
import { api } from '../../../lib/api';

export const ForgotPasswordScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { world } = useWorldEngine();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSendReset = async () => {
    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }

    setLoading(true);
    try {
      // Call API to send reset email
      const response = await api.post('/auth/forgot-password', { email });

      if (response.data.success) {
        setSent(true);
      } else {
        Alert.alert('Error', response.data.error || 'Failed to send reset email.');
      }
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.error || 'Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <View style={[styles.container, { backgroundColor: world.colors.background }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.icon}>📧</Text>
          <Text style={styles.title}>Check Your Email</Text>
          <Text style={styles.description}>
            We've sent a password reset link to {email}. Please check your inbox and follow the instructions.
          </Text>
          
          <TouchableOpacity
            style={[styles.button, { backgroundColor: world.theme.primary }]}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.buttonText}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.icon}>🔑</Text>
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.description}>
          Enter your email address and we'll send you a link to reset your password.
        </Text>

        <TextInput
          style={[styles.input, { borderColor: world.theme.primary }]}
          placeholder="Email address"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: world.theme.primary }]}
          onPress={handleSendReset}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.linkText}>Remember your password? Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  backBtn: { padding: 20, paddingTop: 50 },
  backText: { fontSize: 28, color: '#FFF' },
  content: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 64, marginBottom: 24 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 12 },
  description: { fontSize: 14, color: '#888', textAlign: 'center', marginBottom: 32, lineHeight: 22 },
  input: { width: '100%', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 16, color: '#FFF', fontSize: 16, borderWidth: 1 },
  button: { width: '100%', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 16 },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  linkText: { color: '#888', marginTop: 24, fontSize: 14 },
});

export default ForgotPasswordScreen;