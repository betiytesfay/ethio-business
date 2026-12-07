import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { Institution } from '../types';
import { THEME } from '../constants/theme';

interface InstitutionCardProps {
  institution: Institution;
}

export const InstitutionCard: React.FC<InstitutionCardProps> = ({ institution }) => {
  const dialPhone = () => {
    Linking.openURL(`tel:${institution.phone}`);
  };

  const openWebsite = () => {
    if (institution.website) {
      Linking.openURL(institution.website);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Ionicons
            name={institution.type === 'bank' ? 'business' : 'wallet-outline'}
            size={22}
            color={THEME.colors.primary}
          />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.name}>{institution.name}</Text>
          <View style={styles.cityRow}>
            <Ionicons name="location-outline" size={12} color={THEME.colors.textMuted} />
            <Text style={styles.city}>{institution.city}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.description}>{institution.description}</Text>

      <View style={styles.specsContainer}>
        <View style={styles.specItem}>
          <Text style={styles.specLabel}>የብድር ትኩረት:</Text>
          <Text style={styles.specValue}>{institution.financingFocus}</Text>
        </View>
        <View style={styles.specItem}>
          <Text style={styles.specLabel}>የራስ ድርሻ ቁጠባ:</Text>
          <Text style={styles.equityValue}>{institution.equityRequirement}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.callButton} onPress={dialPhone} activeOpacity={0.8}>
          <Ionicons name="call" size={16} color="#ffffff" />
          <Text style={styles.callButtonText}>{institution.phone}</Text>
        </TouchableOpacity>

        {institution.website && (
          <TouchableOpacity style={styles.webButton} onPress={openWebsite} activeOpacity={0.8}>
            <Ionicons name="globe-outline" size={16} color={THEME.colors.primary} />
            <Text style={styles.webButtonText}>ድረ-ገጽ</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: THEME.spacing.md,
    ...THEME.shadows.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  city: {
    fontSize: 12,
    color: THEME.colors.textMuted,
  },
  description: {
    fontSize: 13,
    color: THEME.colors.textSecondary,
    lineHeight: 18,
    marginBottom: 10,
  },
  specsContainer: {
    backgroundColor: '#f8fafc',
    borderRadius: THEME.borderRadius.md,
    padding: 10,
    marginBottom: 12,
    gap: 4,
  },
  specItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  specLabel: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    fontWeight: '500',
  },
  specValue: {
    fontSize: 11,
    color: THEME.colors.textPrimary,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  equityValue: {
    fontSize: 11,
    color: THEME.colors.accent,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  callButton: {
    flex: 1,
    backgroundColor: THEME.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.md,
  },
  callButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  webButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ffffff',
  },
  webButtonText: {
    color: THEME.colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
});

