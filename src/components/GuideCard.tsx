import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Guide } from '../types';
import { THEME } from '../constants/theme';

interface GuideCardProps {
  guide: Guide;
  onPress: () => void;
  isCompleted?: boolean;
}

export const GuideCard: React.FC<GuideCardProps> = ({
  guide,
  onPress,
}) => {
  const getIconName = (id: string): any => {
    switch (id) {
      case 'customers':
        return 'people';
      case 'business-plan':
        return 'document-text';
      case 'starting-a-business':
        return 'briefcase';
      case 'production-tracking':
        return 'construct';
      default:
        return 'book';
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={[styles.iconContainer, guide.id === 'customers' && styles.customerIconBox]}>
        <Ionicons
          name={getIconName(guide.id)}
          size={20}
          color={guide.id === 'customers' ? THEME.colors.accent : THEME.colors.primary}
        />
      </View>

      {/* Title ONLY - no small description, no time badge */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {guide.title}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  customerIconBox: {
    backgroundColor: '#fffbeb',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
});
