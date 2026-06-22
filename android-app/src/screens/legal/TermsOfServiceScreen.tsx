/**
 * HOXBOX - Terms of Service Screen
 * Compliant with App Store and Google Play requirements
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';
import { CinematicCard } from '../../components/CinematicKit';

export const TermsOfServiceScreen: React.FC = () => {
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
        <Text style={styles.headerTitle}>Terms of Service</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <CinematicCard accent={world.theme.primary} style={styles.termsCard}>
          {/* Last Updated */}
          <View style={styles.updatedBadge}>
            <Text style={styles.updatedText}>Last Updated: {lastUpdated}</Text>
          </View>

          {/* Agreement */}
          <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
          <Text style={styles.text}>
            By downloading, installing, or using the HOXBOX application ("App") and related 
            services, you agree to be bound by these Terms of Service ("Terms"). If you do 
            not agree to these Terms, do not use our Services.
          </Text>
          <Text style={styles.text}>
            You represent that you are at least 13 years old (or the minimum age required 
            in your country). Users under 18 should review these Terms with a parent or guardian.
          </Text>
        </View>

        {/* Description of Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Description of Services</Text>
          <Text style={styles.text}>
            HOXBOX provides a streaming platform for short-form video content ("Series") 
            featuring animated stories across multiple genres and themes ("Worlds"). Our Services include:
          </Text>
          <Text style={styles.bullet}>• Video streaming and playback</Text>
          <Text style={styles.bullet}>• Virtual currency (HOXBOX Coins)</Text>
          <Text style={styles.bullet}>• User profiles and progress tracking</Text>
          <Text style={styles.bullet}>• In-app purchases and rewards</Text>
          <Text style={styles.bullet}>• Social features and interactions</Text>
        </View>

        {/* User Accounts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. User Accounts</Text>
          <Text style={styles.text}>
            To access certain features, you must create an account. You are responsible for:
          </Text>
          <Text style={styles.bullet}>• Maintaining the confidentiality of your login credentials</Text>
          <Text style={styles.bullet}>• All activities under your account</Text>
          <Text style={styles.bullet}>• Notifying us of unauthorized access immediately</Text>
          <Text style={styles.bullet}>• Providing accurate and complete information</Text>
          <Text style={styles.text}>
            We reserve the right to suspend or terminate accounts that violate these Terms 
            or are used for prohibited activities.
          </Text>
        </View>

        {/* Content and Intellectual Property */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Content and Intellectual Property</Text>
          <Text style={styles.text}>
            All content available through HOXBOX, including but not limited to videos, 
            images, text, graphics, logos, and software, is owned by HOXBOX or its 
            licensors and is protected by intellectual property laws.
          </Text>
          <Text style={styles.text}>
            You may not:
          </Text>
          <Text style={styles.bullet}>• Copy, download, or redistribute our content</Text>
          <Text style={styles.bullet}>• Use content for commercial purposes without permission</Text>
          <Text style={styles.bullet}>• Remove or alter copyright notices</Text>
          <Text style={styles.bullet}>• Attempt to bypass content protection measures</Text>
          <Text style={styles.bullet}>• Create derivative works from our content</Text>
        </View>

        {/* Virtual Currency */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. Virtual Currency (HOXBOX Coins)</Text>
          <View style={styles.importantBox}>
            <Text style={styles.importantTitle}>⚠️ IMPORTANT DISCLAIMERS</Text>
          </View>
          <Text style={styles.bullet}>• HOXBOX Coins have NO real-world monetary value</Text>
          <Text style={styles.bullet}>• HOXBOX Coins cannot be exchanged for real currency</Text>
          <Text style={styles.bullet}>• HOXBOX Coins cannot be transferred between users</Text>
          <Text style={styles.bullet}>• HOXBOX Coins are non-refundable unless required by law</Text>
          <Text style={styles.bullet}>• Purchases are final once completed</Text>
          <Text style={styles.text}>
            HOXBOX Coins can be earned through app usage or purchased via in-app purchases. 
            All purchases of HOXBOX Coins are final and non-refundable, except as required 
            by applicable law.
          </Text>
        </View>

        {/* In-App Purchases */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>6. In-App Purchases</Text>
          <Text style={styles.text}>
            Our App may include optional in-app purchases, including:
          </Text>
          <Text style={styles.bullet}>• HOXBOX Coins packages</Text>
          <Text style={styles.bullet}>• Premium subscriptions</Text>
          <Text style={styles.bullet}>• Virtual items and upgrades</Text>
          <Text style={styles.text}>
            All purchases are processed through your Apple ID or Google Play account. 
            You agree to pay all charges at the prices displayed. Prices are subject 
            to change with notice.
          </Text>
          <View style={styles.importantBox}>
            <Text style={styles.importantText}>
              Subscription auto-renews unless cancelled 24 hours before the end of the 
              current period. You can manage or cancel subscriptions in your device settings.
            </Text>
          </View>
        </View>

        {/* Acceptable Use */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>7. Acceptable Use</Text>
          <Text style={styles.text}>You agree NOT to:</Text>
          <Text style={styles.bullet}>• Violate any applicable laws or regulations</Text>
          <Text style={styles.bullet}>• Infringe on intellectual property rights</Text>
          <Text style={styles.bullet}>• Harass, abuse, or harm other users</Text>
          <Text style={styles.bullet}>• Post inappropriate or offensive content</Text>
          <Text style={styles.bullet}>• Spam or send unsolicited messages</Text>
          <Text style={styles.bullet}>• Attempt to hack or interfere with our Services</Text>
          <Text style={styles.bullet}>• Use automated systems without permission</Text>
          <Text style={styles.bullet}>• Create multiple accounts fraudulently</Text>
        </View>

        {/* Limitation of Liability */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>8. Limitation of Liability</Text>
          <Text style={styles.text}>
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, HOXBOX AND ITS AFFILIATES SHALL NOT 
            BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE 
            DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, USE, GOODWILL, 
            OR OTHER INTANGIBLE LOSSES.
          </Text>
          <Text style={styles.text}>
            OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE TWELVE (12) 
            MONTHS PRECEDING THE CLAIM.
          </Text>
        </View>

        {/* Disclaimer of Warranties */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>9. Disclaimer of Warranties</Text>
          <Text style={styles.text}>
            OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF 
            ANY KIND, EITHER EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT:
          </Text>
          <Text style={styles.bullet}>• Services will be uninterrupted or error-free</Text>
          <Text style={styles.bullet}>• Content will be available at all times</Text>
          <Text style={styles.bullet}>• Defects will be corrected</Text>
          <Text style={styles.bullet}>• Services are free of viruses or harmful components</Text>
        </View>

        {/* Termination */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>10. Termination</Text>
          <Text style={styles.text}>
            We may terminate or suspend your access to Services immediately, without 
            prior notice, for any reason, including breach of these Terms. Upon termination, 
            your right to use Services ceases immediately.
          </Text>
          <Text style={styles.text}>
            Virtual items and HOXBOX Coins have no value upon termination and will not 
            be refunded.
          </Text>
        </View>

        {/* Governing Law */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>11. Governing Law</Text>
          <Text style={styles.text}>
            These Terms shall be governed by and construed in accordance with the laws of 
            the State of California, United States, without regard to its conflict of 
            law provisions. Any disputes shall be resolved in the courts of San Francisco 
            County, California.
          </Text>
        </View>

        {/* Changes to Terms */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>12. Modifications</Text>
          <Text style={styles.text}>
            We reserve the right to modify these Terms at any time. We will provide 
            notice of material changes by posting the updated Terms within the App and 
            updating the "Last Updated" date. Your continued use after changes constitutes 
            acceptance of the new Terms.
          </Text>
        </View>

        {/* Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>13. Contact</Text>
          <Text style={styles.text}>
            For questions about these Terms of Service:
          </Text>
          <Text style={styles.contactInfo}>
            📧 legal@hoxbox.com{'\n'}
            🌐 www.hoxbox.com/terms{'\n'}
            📍 HOXBOX Inc.{'\n'}
            123 Entertainment Ave{'\n'}
            San Francisco, CA 94105
          </Text>
        </View>

        <View style={{ height: 40 }} />
        </CinematicCard>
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
  termsCard: { marginHorizontal: 16, marginVertical: 20, padding: 20, backgroundColor: 'rgba(255,255,255,0.05)' },
  updatedBadge: { backgroundColor: '#3b82f6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, alignSelf: 'flex-start', marginBottom: 20 },
  updatedText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  section: { marginBottom: 28 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 12 },
  text: { fontSize: 15, color: '#cbd5e1', lineHeight: 24, marginBottom: 8 },
  bullet: { fontSize: 14, color: '#94a3b8', lineHeight: 22, paddingLeft: 8 },
  importantBox: { backgroundColor: '#f59e0b20', padding: 12, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#f59e0b', marginVertical: 12 },
  importantTitle: { fontSize: 14, fontWeight: 'bold', color: '#f59e0b', marginBottom: 8 },
  importantText: { fontSize: 13, color: '#f59e0b', lineHeight: 20 },
  contactInfo: { fontSize: 14, color: '#cbd5e1', lineHeight: 24, marginTop: 8 },
});

export default TermsOfServiceScreen;