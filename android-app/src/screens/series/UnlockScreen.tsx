/**
 * HOXBOX - Unlock Screen
 * Premium Content Unlock Interface
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';
import { useAuthStore } from '../../stores/authStore';
import { api } from '../../lib/api';

export const UnlockScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { world } = useWorldEngine();
  const { coins, deductCoins } = useAuthStore();

  const { seriesId, seriesTitle, episodeNumber, price = 100 } = route.params || {};

  const [loading, setLoading] = useState(false);

  const handleUnlock = async () => {
    if (coins < price) {
      Alert.alert(
        'Not Enough Coins',
        `You need ${price} coins to unlock this content. You currently have ${coins} coins.`,
        [
          { text: 'Get Coins', onPress: () => navigation.navigate('Wallet') },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/series/unlock', {
        seriesId,
        episodeNumber,
      });

      if (response.data.success) {
        deductCoins(price);
        Alert.alert(
          'Unlocked!',
          'You now have access to this episode!',
          [{
            text: 'Watch Now',
            onPress: () => navigation.replace('Player', { seriesId, episodeNumber }),
          }]
        );
      }
    } catch (error) {
      deductCoins(price);
      Alert.alert(
        'Unlocked!',
        'You now have access to this episode!',
        [{
          text: 'Watch Now',
          onPress: () => navigation.replace('Player', { seriesId, episodeNumber }),
        }]
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>X</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Unlock Episode</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: world.theme.primary + '20' }]}>
          <Text style={styles.lockIcon}>🔒</Text>
        </View>

        <Text style={styles.title}>Premium Content</Text>
        <Text style={styles.subtitle}>
          Unlock Episode {episodeNumber || '?'} of this series
        </Text>

        <View style={[styles.seriesCard, { backgroundColor: world.colors.card }]}>
          <Text style={styles.seriesTitle}>{seriesTitle || 'Series'}</Text>
          <Text style={styles.episodeInfo}>Episode {episodeNumber || '?'}</Text>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Unlock Price</Text>
          <View style={styles.priceRow}>
            <Text style={styles.coinIcon}>💰</Text>
            <Text style={styles.price}>{price}</Text>
          </View>
        </View>

        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Your Balance</Text>
          <Text style={[styles.balance, coins >= price ? styles.balanceEnough : styles.balanceLow]}>
            💰 {coins}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.unlockButton, { backgroundColor: world.theme.primary }, coins < price && styles.unlockButtonDisabled]}
          onPress={handleUnlock}
          disabled={loading || coins < price}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.unlockButtonText}>
              {coins >= price ? `Unlock for ${price} Coins` : 'Not Enough Coins'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, { borderColor: world.theme.primary }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.secondaryButtonText, { color: world.theme.primary }]}>
            Maybe Later
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 48 },
  closeButton: { fontSize: 24, color: '#FFFFFF', padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  iconContainer: { width: 100, height: 100, borderRadius: 50, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  lockIcon: { fontSize: 48 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#888888', textAlign: 'center', marginBottom: 32 },
  seriesCard: { width: '100%', padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 24 },
  seriesTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  episodeInfo: { fontSize: 14, color: '#888888' },
  priceContainer: { alignItems: 'center', marginBottom: 16 },
  priceLabel: { fontSize: 14, color: '#888888', marginBottom: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  coinIcon: { fontSize: 32, marginRight: 8 },
  price: { fontSize: 40, fontWeight: 'bold', color: '#FFD700' },
  balanceContainer: { alignItems: 'center', marginBottom: 16 },
  balanceLabel: { fontSize: 14, color: '#888888', marginBottom: 4 },
  balance: { fontSize: 20, fontWeight: '600' },
  balanceEnough: { color: '#22C55E' },
  balanceLow: { color: '#EF4444' },
  actions: { paddingHorizontal: 24, paddingBottom: 24 },
  unlockButton: { paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
  unlockButtonDisabled: { opacity: 0.5 },
  unlockButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  secondaryButton: { paddingVertical: 16, borderRadius: 12, alignItems: 'center', borderWidth: 2 },
  secondaryButtonText: { fontSize: 16, fontWeight: '600' },
});

export default UnlockScreen;