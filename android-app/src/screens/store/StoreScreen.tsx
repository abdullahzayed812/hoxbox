/**
 * HOXBOX - STORE SCREEN
 * Complete Entertainment Store
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorldEngine } from '../../../shared/world-system';
import { CinematicCard, CinematicButton } from '../../components/CinematicKit';
import { CinematicCard, CinematicButton } from '../../components/CinematicKit';

interface StoreItem {
  id: string;
  name: string;
  description: string;
  emoji: string;
  price: number;
  category: 'effects' | 'frames' | 'badges' | 'stickers';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  isOwned: boolean;
}

const STORE_ITEMS: StoreItem[] = [
  { id: '1', name: 'Sparkle', description: 'Magical sparkle effect', emoji: '✨', price: 100, category: 'effects', rarity: 'common', isOwned: false },
  { id: '2', name: 'Rainbow', description: 'Colorful rainbow trail', emoji: '🌈', price: 250, category: 'effects', rarity: 'rare', isOwned: false },
  { id: '3', name: 'Fire', description: 'Blazing fire effect', emoji: '🔥', price: 500, category: 'effects', rarity: 'epic', isOwned: false },
  { id: '4', name: 'Crystal', description: 'Crystal shimmer', emoji: '💎', price: 750, category: 'effects', rarity: 'epic', isOwned: false },
  { id: '5', name: 'Crown', description: 'Royal crown effect', emoji: '👑', price: 1000, category: 'effects', rarity: 'legendary', isOwned: false },
  { id: '6', name: 'Classic Frame', description: 'Simple elegant frame', emoji: '🖼️', price: 150, category: 'frames', rarity: 'common', isOwned: false },
  { id: '7', name: 'Neon Frame', description: 'Glowing neon border', emoji: '💡', price: 300, category: 'frames', rarity: 'rare', isOwned: false },
  { id: '8', name: 'Golden Frame', description: 'Luxurious gold border', emoji: '🥇', price: 600, category: 'frames', rarity: 'epic', isOwned: false },
  { id: '9', name: 'Diamond Frame', description: 'Premium diamond frame', emoji: '💠', price: 1200, category: 'frames', rarity: 'legendary', isOwned: false },
  { id: '10', name: 'First Watch', description: 'Watch your first episode', emoji: '🎬', price: 0, category: 'badges', rarity: 'common', isOwned: true },
  { id: '11', name: 'Marathon Runner', description: 'Watch 10 episodes', emoji: '🏃', price: 200, category: 'badges', rarity: 'rare', isOwned: false },
  { id: '12', name: 'Collector', description: 'Own 10 items', emoji: '📚', price: 400, category: 'badges', rarity: 'epic', isOwned: false },
  { id: '13', name: 'Legend', description: 'Reach 1000 coins', emoji: '🏆', price: 0, category: 'badges', rarity: 'legendary', isOwned: false },
  { id: '14', name: 'Happy', description: 'Happy reaction sticker', emoji: '😊', price: 50, category: 'stickers', rarity: 'common', isOwned: false },
  { id: '15', name: 'Love', description: 'Love reaction sticker', emoji: '😍', price: 50, category: 'stickers', rarity: 'common', isOwned: false },
  { id: '16', name: 'Wow', description: 'Wow reaction sticker', emoji: '😮', price: 75, category: 'stickers', rarity: 'rare', isOwned: false },
  { id: '17', name: 'Fire Emoji', description: 'Fire reaction sticker', emoji: '🔥', price: 100, category: 'stickers', rarity: 'rare', isOwned: false },
];

export const StoreScreen: React.FC = () => {
  const navigation = useNavigation();
  const { world } = useWorldEngine();
  const [coins, setCoins] = useState(500);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [ownedItems, setOwnedItems] = useState<string[]>(['10']);

  const categories = [
    { id: 'all', name: 'All', emoji: '🛍️' },
    { id: 'effects', name: 'Effects', emoji: '✨' },
    { id: 'frames', name: 'Frames', emoji: '🖼️' },
    { id: 'badges', name: 'Badges', emoji: '🏅' },
    { id: 'stickers', name: 'Stickers', emoji: '😊' },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? STORE_ITEMS 
    : STORE_ITEMS.filter(item => item.category === selectedCategory);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return '#9E9E9E';
      case 'rare': return '#2196F3';
      case 'epic': return '#9C27B0';
      case 'legendary': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  const handlePurchase = (item: StoreItem) => {
    if (item.price === 0) return;
    if (coins >= item.price && !ownedItems.includes(item.id)) {
      setCoins(prev => prev - item.price);
      setOwnedItems(prev => [...prev, item.id]);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: world.colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>World Store</Text>
        <View style={styles.coinBalance}>
          <Text style={styles.coinIcon}>🪙</Text>
          <Text style={[styles.coinAmount, { color: world.theme.primary }]}>
            {coins.toLocaleString()}
          </Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoryButton,
              selectedCategory === cat.id && { backgroundColor: world.theme.primary + '30' }
            ]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
            <Text style={[styles.categoryName, selectedCategory === cat.id && { color: world.theme.primary }]}>
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.itemsContainer}>
        <View style={styles.itemsGrid}>
          {filteredItems.map(item => (
            <CinematicCard
              key={item.id}
              accent={getRarityColor(item.rarity)}
              style={[
                styles.itemCard,
                { 
                  borderColor: getRarityColor(item.rarity),
                  borderWidth: item.rarity === 'legendary' ? 2 : 1
                }
              ]}
            >
              <View style={[styles.itemEmojiContainer, { backgroundColor: getRarityColor(item.rarity) + '20' }]}>
                <Text style={styles.itemEmoji}>{item.emoji}</Text>
              </View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemRarity}>{item.rarity.toUpperCase()}</Text>
              {item.price === 0 ? (
                <Text style={[styles.itemPrice, { color: '#4CAF50' }]}>FREE</Text>
              ) : ownedItems.includes(item.id) ? (
                <View style={[styles.ownedBadge, { backgroundColor: '#4CAF50' }]}>
                  <Text style={styles.ownedText}>OWNED</Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={[
                    styles.buyButton,
                    { backgroundColor: coins >= item.price ? world.theme.primary : '#555555' }
                  ]}
                  onPress={() => handlePurchase(item)}
                  disabled={coins < item.price}
                >
                  <Text style={styles.buyButtonText}>🪙 {item.price}</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 48 },
  backButton: { fontSize: 24, color: '#FFFFFF' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  coinBalance: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  coinIcon: { fontSize: 18, marginRight: 6 },
  coinAmount: { fontSize: 16, fontWeight: 'bold' },
  categoryScroll: { maxHeight: 60 },
  categoryButton: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, marginRight: 12, marginLeft: 16 },
  categoryEmoji: { fontSize: 16, marginRight: 6 },
  categoryName: { fontSize: 14, color: '#FFFFFF' },
  categoriesCard: { marginHorizontal: 16, marginVertical: 12, paddingVertical: 12 },
  itemsContainer: { flex: 1 },
  itemsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, justifyContent: 'space-between' },
  itemCard: { width: '48%', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 16, alignItems: 'center', marginBottom: 12 },
  itemEmojiContainer: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  itemEmoji: { fontSize: 32 },
  itemName: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center' },
  itemRarity: { fontSize: 10, color: '#888888', marginTop: 2 },
  itemPrice: { fontSize: 14, fontWeight: 'bold', marginTop: 8 },
  buyButton: { marginTop: 8, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 12 },
  buyButtonText: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' },
  ownedBadge: { marginTop: 8, paddingHorizontal: 16, paddingVertical: 6, borderRadius: 12 },
  ownedText: { fontSize: 12, fontWeight: 'bold', color: '#FFFFFF' },
});

export default StoreScreen;