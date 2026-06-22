/**
 * HOXBOX - Privacy Policy Screen
 * Compliant with GDPR, CCPA, COPPA
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';

export const PrivacyPolicyScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { world } = useWorldEngine();

  const lastUpdated = 'June 14, 2026';

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Last Updated */}
        <View style={styles.updatedBadge}>
          <Text style={styles.updatedText}>Last Updated: {lastUpdated}</Text>
        </View>

        {/* Introduction */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Introduction</Text>
          <Text style={styles.text}>
            HOXBOX Inc. ("we", "our", or "us") is committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your 
            information when you use our mobile application, website, and related services 
            (collectively, the "Services").
          </Text>
          <Text style={styles.text}>
            Please read this Privacy Policy carefully. By accessing or using our Services, 
            you acknowledge that you have read, understood, and agree to be bound by all 
            the terms of this Privacy Policy.
          </Text>
        </View>

        {/* Information We Collect */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Information We Collect</Text>
          
          <Text style={styles.subsection}>2.1 Personal Information</Text>
          <Text style={styles.text}>
            We may collect personal information that you voluntarily provide, including:
          </Text>
          <Text style={styles.bullet}>• Name and email address</Text>
          <Text style={styles.bullet}>• Profile information and avatar</Text>
          <Text style={styles.bullet}>• Date of birth (for age verification)</Text>
          <Text style={styles.bullet}>• Payment information (processed securely)</Text>
          <Text style={styles.bullet}>• Device identifiers and technical data</Text>

          <Text style={styles.subsection}>2.2 Automatically Collected Information</Text>
          <Text style={styles.text}>When you use our Services, we automatically collect:</Text>
          <Text style={styles.bullet}>• Device type and operating system</Text>
          <Text style={styles.bullet}>• Usage patterns and preferences</Text>
          <Text style={styles.bullet}>• IP address and location (with consent)</Text>
          <Text style={styles.bullet}>• Cookies and similar technologies</Text>
        </View>

        {/* How We Use Your Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. How We Use Your Information</Text>
          <Text style={styles.text}>We use collected information to:</Text>
          <Text style={styles.bullet}>• Provide and maintain our Services</Text>
          <Text style={styles.bullet}>• Personalize your experience</Text>
          <Text style={styles.bullet}>• Process transactions and payments</Text>
          <Text style={styles.bullet}>• Send service-related communications</Text>
          <Text style={styles.bullet}>• Improve and develop new features</Text>
          <Text style={styles.bullet}>• Protect against fraud and abuse</Text>
          <Text style={styles.bullet}>• Comply with legal obligations</Text>
        </View>

        {/* Information Sharing */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Information Sharing</Text>
          <Text style={styles.text}>
            We do NOT sell your personal information. We may share information with:
          </Text>
          <Text style={styles.bullet}>• Service providers (hosting, analytics, payments)</Text>
          <Text style={styles.bullet}>• Legal authorities when required by law</Text>
          <Text style={styles.bullet}>• Business partners with your consent</Text>
        </View>

        {/* Data Retention */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. Data Retention</Text>
          <Text style={styles.text}>
            We retain your information only as long as necessary to provide Services, 
            comply with legal obligations, resolve disputes, and enforce agreements. 
            Account deletion requests are processed within 30 days.
          </Text>
        </View>

        {/* Your Rights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>6. Your Rights (GDPR/CCPA)</Text>
          
          <Text style={styles.subsection}>For EU Users (GDPR):</Text>
          <Text style={styles.bullet}>• Right to access your data</Text>
          <Text style={styles.bullet}>• Right to rectification</Text>
          <Text style={styles.bullet}>• Right to erasure ("Right to be Forgotten")</Text>
          <Text style={styles.bullet}>• Right to data portability</Text>
          <Text style={styles.bullet}>• Right to object to processing</Text>
          
          <Text style={styles.subsection}>For California Users (CCPA):</Text>
          <Text style={styles.bullet}>• Right to know what data is collected</Text>
          <Text style={styles.bullet}>• Right to delete your data</Text>
          <Text style={styles.bullet}>• Right to opt-out of data sales</Text>
          <Text style={styles.bullet}>• Right to non-discrimination</Text>
        </View>

        {/* Children's Privacy */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>7. Children's Privacy (COPPA)</Text>
          <Text style={styles.text}>
            Our Services are not directed to children under 13. We do not knowingly 
            collect personal information from children under 13. If you are a parent 
            or guardian and believe your child has provided us with personal information, 
            please contact us immediately at privacy@hoxbox.com.
          </Text>
        </View>

        {/* Security */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>8. Data Security</Text>
          <Text style={styles.text}>
            We implement industry-standard security measures including:
          </Text>
          <Text style={styles.bullet}>• Encryption of data in transit (HTTPS)</Text>
          <Text style={styles.bullet}>• Secure storage with encryption at rest</Text>
          <Text style={styles.bullet}>• Regular security assessments</Text>
          <Text style={styles.bullet}>• Access controls and authentication</Text>
        </View>

        {/* International Transfers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>9. International Data Transfers</Text>
          <Text style={styles.text}>
            Your information may be transferred to and processed in countries outside 
            your residence. We ensure appropriate safeguards are in place for such 
            transfers, including Standard Contractual Clauses.
          </Text>
        </View>

        {/* Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>10. Contact Us</Text>
          <Text style={styles.text}>
            For privacy-related questions or to exercise your rights:
          </Text>
          <Text style={styles.contactInfo}>
            📧 privacy@hoxbox.com{'\n'}
            🌐 www.hoxbox.com/privacy{'\n'}
            📍 HOXBOX Inc.{'\n'}
            123 Entertainment Ave{'\n'}
            San Francisco, CA 94105{'\n'}
            Response time: 24-48 hours
          </Text>
        </View>

        {/* Changes to Policy */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>11. Changes to This Policy</Text>
          <Text style={styles.text}>
            We may update this Privacy Policy periodically. We will notify you of 
            material changes by posting the new policy on this page and updating the 
            "Last Updated" date. Continued use after changes constitutes acceptance.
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
  updatedBadge: { backgroundColor: '#3b82f6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, alignSelf: 'flex-start', marginBottom: 20 },
  updatedText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  section: { marginBottom: 28 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 12 },
  subsection: { fontSize: 16, fontWeight: '600', color: '#FFFFFF', marginTop: 12, marginBottom: 8 },
  text: { fontSize: 15, color: '#cbd5e1', lineHeight: 24, marginBottom: 8 },
  bullet: { fontSize: 14, color: '#94a3b8', lineHeight: 22, paddingLeft: 8 },
  contactInfo: { fontSize: 14, color: '#cbd5e1', lineHeight: 24, marginTop: 8 },
});

export default PrivacyPolicyScreen;