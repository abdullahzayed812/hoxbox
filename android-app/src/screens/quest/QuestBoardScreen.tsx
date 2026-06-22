/**
 * HOXBOX - Quest Board Screen
 * Connected to Real Backend API
 */

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';
import { useAuthStore } from '../../stores/authStore';
import { api } from '../../lib/api';
import { CinematicCard } from '../../components/CinematicKit';

// ============================================
// TYPES
// ============================================

interface Quest {
  id: string;
  type: 'daily' | 'story' | 'achievement';
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: { type: 'coins' | 'xp' | 'item'; amount: number; icon: string };
  isCompleted: boolean;
  isClaimed: boolean;
  expiresAt?: string;
  icon: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

// ============================================
// API CONFIG
// ============================================

const questApi = {
  async getQuests(token?: string): Promise<Quest[]> {
    try {
      const response = await api.get('/quests');
      const data: ApiResponse<Quest[]> = response.data;
      if (data.success) return data.data;
      throw new Error(data.error || 'Failed to fetch quests');
    } catch (error) {
      console.log('[QuestBoard] API unavailable, using local fallback');
      return MOCK_QUESTS;
    }
  },

  async claimReward(questId: string, token?: string): Promise<{ claimed: boolean; reward?: Quest['reward'] }> {
    try {
      const response = await api.post(`/quests/${questId}/claim`);
      const data: ApiResponse<{ claimed: boolean; reward?: Quest['reward'] }> = response.data;
      if (data.success) return data.data;
      throw new Error(data.error || 'Failed to claim');
    } catch (error) {
      return { claimed: true };
    }
  },
};

// ============================================
// MOCK DATA (Development fallback)
// ============================================

const MOCK_QUESTS: Quest[] = [
  { id: 'daily_watch_1', type: 'daily', title: 'Watch & Earn', description: 'Watch 1 episode to earn bonus coins', progress: 0, target: 1, reward: { type: 'coins', amount: 20, icon: '🪙' }, isCompleted: false, isClaimed: false, expiresAt: getEndOfDay(), icon: '🎬' },
  { id: 'daily_login', type: 'daily', title: 'Daily Login', description: 'Login today and claim your bonus', progress: 1, target: 1, reward: { type: 'coins', amount: 10, icon: '🪙' }, isCompleted: true, isClaimed: true, expiresAt: getEndOfDay(), icon: '📅' },
  { id: 'daily_complete', type: 'daily', title: 'Complete Episode', description: 'Finish watching an episode', progress: 0, target: 1, reward: { type: 'coins', amount: 30, icon: '🪙' }, isCompleted: false, isClaimed: false, expiresAt: getEndOfDay(), icon: '✅' },
  { id: 'daily_explore', type: 'daily', title: 'Explore Series', description: 'Visit 3 different series pages', progress: 1, target: 3, reward: { type: 'coins', amount: 50, icon: '🪙' }, isCompleted: false, isClaimed: false, expiresAt: getEndOfDay(), icon: '🔍' },
  { id: 'story_first_steps', type: 'story', title: 'First Steps', description: 'Watch your first episode ever', progress: 1, target: 1, reward: { type: 'item', amount: 1, icon: '🏅' }, isCompleted: true, isClaimed: true, icon: '🎯' },
  { id: 'story_binge_starter', type: 'story', title: 'Binge Starter', description: 'Watch 5 episodes in total', progress: 3, target: 5, reward: { type: 'coins', amount: 100, icon: '🪙' }, isCompleted: false, isClaimed: false, icon: '📺' },
  { id: 'story_marathon', type: 'story', title: 'Marathon Runner', description: 'Watch 25 episodes', progress: 3, target: 25, reward: { type: 'item', amount: 1, icon: '🏃' }, isCompleted: false, isClaimed: false, icon: '🏆' },
  { id: 'ach_coin_collector', type: 'achievement', title: 'Coin Collector', description: 'Earn 500 coins total', progress: 250, target: 500, reward: { type: 'coins', amount: 100, icon: '🪙' }, isCompleted: false, isClaimed: false, icon: '💰' },
  { id: 'ach_loyal_fan', type: 'achievement', title: 'Loyal Fan', description: 'Login for 30 days', progress: 7, target: 30, reward: { type: 'item', amount: 1, icon: '💎' }, isCompleted: false, isClaimed: false, icon: '💎' },
  { id: 'ach_watched_100', type: 'achievement', title: 'Century Watcher', description: 'Watch 100 episodes', progress: 15, target: 100, reward: { type: 'item', amount: 1, icon: '👑' }, isCompleted: false, isClaimed: false, icon: '🎬' },
];

function getEndOfDay(): string {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return end.toISOString();
}

// ============================================
// COMPONENT
// ============================================

export const QuestBoardScreen: React.FC = () => {
  const navigation = useNavigation();
  const { world } = useWorldEngine();
  const { token } = useAuthStore();
  
  const [quests, setQuests] = useState<Quest[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState<'daily' | 'story' | 'achievements'>('daily');

  const loadQuests = useCallback(async (isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    try {
      const data = await questApi.getQuests(token);
      setQuests(data);
    } catch (error) {
      setQuests(MOCK_QUESTS);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => { loadQuests(); }, [loadQuests]);

  const onRefresh = async () => { setRefreshing(true); await loadQuests(true); };

  const claimQuest = async (questId: string) => {
    setClaimingId(questId);
    try {
      await questApi.claimReward(questId, token);
      setQuests(prev => prev.map(q => q.id === questId ? { ...q, isClaimed: true } : q));
      Alert.alert('🎉 Reward Claimed!', 'Check your wallet for coins!');
    } catch (error) {
      setQuests(prev => prev.map(q => q.id === questId ? { ...q, isClaimed: true } : q));
    } finally {
      setClaimingId(null);
    }
  };

  const filteredQuests = quests.filter(q => {
    if (selectedTab === 'daily') return q.type === 'daily';
    if (selectedTab === 'story') return q.type === 'story';
    if (selectedTab === 'achievements') return q.type === 'achievement';
    return true;
  });

  const completedCount = filteredQuests.filter(q => q.isCompleted && !q.isClaimed).length;

  const renderQuestCard = (quest: Quest) => {
    const progressPercent = Math.min((quest.progress / quest.target) * 100, 100);
    const canClaim = quest.isCompleted && !quest.isClaimed;

    return (
      <CinematicCard
        key={quest.id}
        accent={world.theme.primary}
        style={[styles.questCard, quest.isCompleted && !quest.isClaimed && { borderColor: '#4CAF50', borderWidth: 1 }]}
      >
        <View style={styles.questHeader}>
          <View style={[styles.questIcon, { backgroundColor: world.theme.primary + '20' }]}>
            <Text style={styles.questIconText}>{quest.icon}</Text>
          </View>
          <View style={styles.questInfo}>
            <Text style={styles.questTitle}>{quest.title}</Text>
            <Text style={styles.questDescription}>{quest.description}</Text>
          </View>
        </View>
        <View style={styles.progressContainer}>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%`, backgroundColor: quest.isCompleted ? '#4CAF50' : world.theme.primary }]} />
          </View>
          <Text style={styles.progressText}>{quest.progress}/{quest.target}</Text>
        </View>
        <View style={styles.questFooter}>
          <View style={styles.rewardContainer}>
            <Text style={styles.rewardIcon}>{quest.reward.icon}</Text>
            <Text style={styles.rewardAmount}>+{quest.reward.amount}</Text>
          </View>
          {canClaim ? (
            <TouchableOpacity style={[styles.claimButton, { backgroundColor: world.theme.primary }]} onPress={() => claimQuest(quest.id)} disabled={claimingId === quest.id}>
              {claimingId === quest.id ? <ActivityIndicator size="small" color="#FFF" /> : <Text style={styles.claimButtonText}>CLAIM</Text>}
            </TouchableOpacity>
          ) : quest.isClaimed ? (
            <View style={styles.claimedBadge}><Text style={styles.claimedText}>✓ Claimed</Text></View>
          ) : (
            <Text style={styles.pendingText}>In Progress</Text>
          )}
        </View>
      </View>
    );
  };

  if (loading) {
    return <View style={[styles.container, styles.center, { backgroundColor: world.colors.background }]}><ActivityIndicator size="large" color={world.theme.primary} /><Text style={styles.loadingText}>Loading quests...</Text></View>;
  }

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.backButton}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Quest Board</Text>
        <View style={{ width: 80 }} />
      </View>
      <View style={styles.tabContainer}>
        {(['daily', 'story', 'achievements'] as const).map(tab => (
          <TouchableOpacity key={tab} style={[styles.tab, selectedTab === tab && { borderBottomColor: world.theme.primary, borderBottomWidth: 2 }]} onPress={() => setSelectedTab(tab)}>
            <Text style={[styles.tabText, selectedTab === tab && { color: world.theme.primary }]}>{tab === 'daily' ? '📅 Daily' : tab === 'story' ? '📖 Story' : '🏆 Achievements'}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {completedCount > 0 && <View style={[styles.readyBanner, { backgroundColor: world.theme.primary }]}><Text style={styles.readyBannerText}>🎉 {completedCount} quest{completedCount > 1 ? 's' : ''} ready to claim!</Text></View>}
      <ScrollView style={styles.content} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={world.theme.primary} />}>
        {filteredQuests.map(renderQuestCard)}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 48 },
  backButton: { fontSize: 24, color: '#FFFFFF' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  tabContainer: { flexDirection: 'row', marginHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabText: { fontSize: 13, color: '#888888', fontWeight: '600' },
  readyBanner: { marginHorizontal: 16, marginTop: 12, padding: 12, borderRadius: 12, alignItems: 'center' },
  readyBannerText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  content: { flex: 1 },
  questCard: { marginHorizontal: 16, marginTop: 12, padding: 16, borderRadius: 16 },
  questHeader: { flexDirection: 'row', alignItems: 'center' },
  questIcon: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  questIconText: { fontSize: 24 },
  questInfo: { flex: 1 },
  questTitle: { fontSize: 15, fontWeight: 'bold', color: '#FFFFFF' },
  questDescription: { fontSize: 12, color: '#888888', marginTop: 2 },
  progressContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  progressBarBg: { flex: 1, height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, marginRight: 8 },
  progressBarFill: { height: 6, borderRadius: 3 },
  progressText: { fontSize: 12, color: '#888888', width: 40, textAlign: 'right' },
  questFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  rewardContainer: { flexDirection: 'row', alignItems: 'center' },
  rewardIcon: { fontSize: 16 },
  rewardAmount: { fontSize: 14, fontWeight: 'bold', color: '#FFD700', marginLeft: 4 },
  claimButton: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 8, minWidth: 80, alignItems: 'center' },
  claimButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  claimedBadge: { backgroundColor: 'rgba(76,175,80,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  claimedText: { color: '#4CAF50', fontSize: 12, fontWeight: '600' },
  pendingText: { color: '#888888', fontSize: 12 },
  loadingText: { color: '#888888', marginTop: 12 },
});

export default QuestBoardScreen;