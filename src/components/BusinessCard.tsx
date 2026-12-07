import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Business } from '../types';
import { THEME } from '../constants/theme';

interface BusinessCardProps {
  business: Business;
  onPress: () => void;
  onWatchVideo?: () => void;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  business,
  onPress,
  onWatchVideo,
  isBookmarked = false,
  onToggleBookmark,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      {/* Thumbnail + Video Preview Badge */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: business.thumbnailUrl }} style={styles.image} resizeMode="cover" />
        <View style={styles.imageOverlay} />
        
        {/* City Badge */}
        <View style={styles.cityBadge}>
          <Ionicons name="location-sharp" size={12} color="#ffffff" />
          <Text style={styles.cityText}>{business.city}</Text>
        </View>

        {/* Bookmark Button */}
        {onToggleBookmark && (
          <TouchableOpacity
            style={styles.bookmarkButton}
            onPress={onToggleBookmark}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={18}
              color={isBookmarked ? THEME.colors.accent : '#ffffff'}
            />
          </TouchableOpacity>
        )}

        {/* Watch Video CTA overlay */}
        <TouchableOpacity
          style={styles.playButton}
          onPress={onWatchVideo || onPress}
          activeOpacity={0.8}
        >
          <Ionicons name="play" size={16} color="#ffffff" />
          <Text style={styles.playText}>ቪዲዮ እይ</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Category Pill */}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{business.category}</Text>
        </View>

        {/* Title Only */}
        <Text style={styles.title} numberOfLines={1}>
          {business.name}
        </Text>

        {/* Footer with Capital Estimate & Action */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.capitalLabel}>የመነሻ ካፒታል ግምት</Text>
            <View style={styles.capitalBadge}>
              <Ionicons name="cash-outline" size={13} color="#92400e" />
              <Text style={styles.capitalValue}>{business.estimatedCapitalETB}</Text>
            </View>
          </View>

          <View style={styles.arrowIconContainer}>
            <Ionicons name="chevron-forward" size={18} color={THEME.colors.primary} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: THEME.borderRadius.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: THEME.spacing.lg,
    overflow: 'hidden',
    ...THEME.shadows.card,
  },
  imageContainer: {
    height: 160,
    width: '100%',
    position: 'relative',
    backgroundColor: '#e2e8f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  cityBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(20, 54, 92, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cityText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
  },
  bookmarkButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: THEME.colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.borderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    ...THEME.shadows.glow,
  },
  playText: {
    color: '#1e293b',
    fontSize: 12,
    fontWeight: '700',
  },
  content: {
    padding: THEME.spacing.md,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.sm,
    marginBottom: 6,
  },
  categoryText: {
    fontSize: 11,
    color: THEME.colors.primaryLight,
    fontWeight: '600',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
    marginBottom: 2,
  },
  englishTitle: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: THEME.colors.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  capitalLabel: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    marginBottom: 2,
  },
  capitalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.sm,
  },
  capitalValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400e',
  },
  arrowIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
});

