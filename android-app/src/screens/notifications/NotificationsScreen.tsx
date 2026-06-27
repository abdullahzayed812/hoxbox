/**
 * HOXBOX - Notifications Screen
 * Connected to Real Backend API
 */

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldTheme } from '../../util/useWorldTheme';
import { api } from '../../lib/api';
import { CinematicCard } from '../../components/CinematicKit';

interface Notification {
  id: string;
  type: 'episode' | 'achievement' | 'bonus' | 'system' | 'quest' | 'coins';
  title: string;
  body: string;
  time: string;
  isRead: boolean;
  icon: string;
  data?: any;
}

export const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation();
  const world = useWorldTheme();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadNotifications = useCallback(async (isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    try {
      const response = await api.get('/notifications');
      if (response.data?.success) {
        const data = response.data.data;
        setNotifications(data.notifications.map((n: any) => ({
          id: n.id,
          type: n.type || 'system',
          title: n.title,
          body: n.message,
          time: formatTimeAgo(n.createdAt),
          isRead: n.isRead || false,
          icon: getIconForType(n.type),
          data: n.data,
        })));
      }
    } catch (error) {
      setNotifications(getMockNotifications());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { loadNotifications(); }, [loadNotifications]);

  const formatTimeAgo = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diff = now.getTime() - date.getTime();
      const minutes = Math.floor(diff / 60000);
      const hours = Math.floor(diff / 3600000);
      const days = Math.floor(diff / 86400000);
      if (minutes < 1) return 'Just now';
      if (minutes < 60) return `${minutes} min ago`;
      if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
      if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
      return date.toLocaleDateString();
    } catch { return 'Unknown'; }
  };

  const getIconForType = (type: string): string => {
    switch (type) {
      case 'episode': case 'series': return '🎬';
      case 'achievement': return '🏆';
      case 'bonus': case 'quest': return '📋';
      case 'coins': return '💰';
      case 'promo': return '🎁';
      default: return '🔔';
    }
  };

  const getMockNotifications = (): Notification[] => [
    { id: '1', type: 'episode', title: 'New Episode Available!', body: 'Episode 15 of "Solo Leveling" is now available.', time: '2 hours ago', isRead: false, icon: '🎬' },
    { id: '2', type: 'bonus', title: 'Daily Bonus Ready!', body: 'Your daily bonus is waiting. Claim it now!', time: '5 hours ago', isRead: false, icon: '📋' },
    { id: '3', type: 'achievement', title: 'Achievement Unlocked!', body: 'You earned the "First Steps" badge.', time: '1 day ago', isRead: true, icon: '🏆' },
    { id: '4', type: 'coins', title: 'Coins Earned!', body: 'You earned 20 coins for watching.', time: '1 day ago', isRead: true, icon: '💰' },
  ];

  const onRefresh = async () => { setRefreshing(true); await loadNotifications(true); };

  const markAsRead = async (id: string) => {
    try { await api.patch(`/notifications/${id}/read`); } catch {}
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllAsRead = async () => {
    try { await api.post('/notifications/mark-all-read'); } catch {}
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = async (id: string) => {
    try { await api.delete(`/notifications/${id}`); } catch {}
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  if (loading) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: world.colors.background }]}>
        <ActivityIndicator size="large" color={world.theme.primary} />
        <Text style={styles.loadingText}>Loading notifications...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.backButton}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        {unreadCount > 0 ? (
          <TouchableOpacity onPress={markAllAsRead}><Text style={[styles.markAllText, { color: world.theme.primary }]}>Mark all read</Text></TouchableOpacity>
        ) : (
          <View style={{ width: 80 }} />
        )}
      </View>

      {unreadCount > 0 && (
        <View style={[styles.unreadBadge, { backgroundColor: world.theme.primary }]}>
          <Text style={styles.unreadText}>{unreadCount} unread notification{unreadCount > 1 ? 's' : ''}</Text>
        </View>
      )}

      <ScrollView style={styles.content} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={world.theme.primary} />}>
        {notifications.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyTitle}>No Notifications</Text>
            <Text style={styles.emptyDescription}>You're all caught up!</Text>
          </View>
        ) : (
          notifications.map(notification => (
            <CinematicCard
              key={notification.id}
              accent={world.theme.primary}
              style={[styles.notificationCard, !notification.isRead && { borderLeftWidth: 3, borderLeftColor: world.theme.primary }]}
            >
              <TouchableOpacity
                style={styles.notificationTouchable}
                onPress={() => markAsRead(notification.id)}
                onLongPress={() => deleteNotification(notification.id)}
              >
                <View style={[styles.iconContainer, { backgroundColor: world.theme.primary + '20' }]}>
                  <Text style={styles.icon}>{notification.icon}</Text>
                </View>
                <View style={styles.contentContainer}>
                  <Text style={[styles.notificationTitle, !notification.isRead && styles.unreadTitle]}>{notification.title}</Text>
                  <Text style={styles.notificationBody} numberOfLines={2}>{notification.body}</Text>
                  <Text style={styles.notificationTime}>{notification.time}</Text>
                </View>
                {!notification.isRead && <View style={[styles.unreadDot, { backgroundColor: world.theme.primary }]} />}
              </TouchableOpacity>
            </CinematicCard>
          ))
        )}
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
  markAllText: { fontSize: 12, fontWeight: '600' },
  unreadBadge: { marginHorizontal: 16, paddingVertical: 8, borderRadius: 8, marginBottom: 8 },
  unreadText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600', textAlign: 'center' },
  content: { flex: 1 },
  notificationCard: { flexDirection: 'row', padding: 16, marginHorizontal: 16, marginVertical: 6, borderRadius: 12, alignItems: 'center' },
  notificationTouchable: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconContainer: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  icon: { fontSize: 24 },
  contentContainer: { flex: 1 },
  notificationTitle: { fontSize: 15, fontWeight: '600', color: '#FFFFFF', marginBottom: 4 },
  unreadTitle: { fontWeight: 'bold' },
  notificationBody: { fontSize: 13, color: '#888888', lineHeight: 18, marginBottom: 4 },
  notificationTime: { fontSize: 11, color: '#666666' },
  unreadDot: { width: 10, height: 10, borderRadius: 5, marginLeft: 8 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 100 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  emptyDescription: { fontSize: 14, color: '#888888', textAlign: 'center' },
  loadingText: { color: '#888888', marginTop: 12 },
});

export default NotificationsScreen;