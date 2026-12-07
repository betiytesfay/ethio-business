import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { Header } from '../components/Header';
import { VideoPlayerModal } from '../components/VideoPlayerModal';
import { BUSINESSES } from '../data/businesses';
import { StorageService } from '../services/storage';
import { Business } from '../types';
import { THEME } from '../constants/theme';

export const BusinessDetailScreen: React.FC = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { businessId } = route.params;

  const [business, setBusiness] = useState<Business | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    const found = BUSINESSES.find(b => b.id === Number(businessId));
    if (found) {
      setBusiness(found);
    }
    checkBookmark();
  }, [businessId]);

  const checkBookmark = async () => {
    const bookmarked = await StorageService.isBookmarked(Number(businessId));
    setIsBookmarked(bookmarked);
  };

  const handleToggleBookmark = async () => {
    if (!business) return;
    const newState = await StorageService.toggleBookmark(business.id);
    setIsBookmarked(newState);
  };

  const handleShare = async () => {
    if (!business) return;
    try {
      await Share.share({
        title: business.name,
        message: `${business.name} - ${business.description}\nየመነሻ ካፒታል፡ ${business.estimatedCapitalETB}\nበeBizRec መተግበሪያ ላይ ይመልከቱ።`,
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleCall = () => {
    if (business?.phone) {
      Linking.openURL(`tel:${business.phone}`);
    }
  };

  const handleWebsite = () => {
    if (business?.website) {
      Linking.openURL(business.website);
    }
  };

  if (!business) {
    return (
      <View style={styles.center}>
        <Text>የማምረቻው መረጃ እየተጫነ ነው...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title={business.name}
        subtitle={business.category}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={handleShare} style={styles.headerBtn}>
              <Ionicons name="share-social-outline" size={20} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleToggleBookmark} style={styles.headerBtn}>
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={isBookmarked ? THEME.colors.accent : '#ffffff'}
              />
            </TouchableOpacity>
          </View>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Video Banner CTA */}
        <TouchableOpacity
          style={styles.videoBanner}
          onPress={() => setVideoModalOpen(true)}
          activeOpacity={0.9}
        >
          <View style={styles.videoBannerOverlay}>
            <View style={styles.playCircle}>
              <Ionicons name="play" size={28} color="#ffffff" />
            </View>
            <Text style={styles.videoBannerTitle}>የማምረቻ ማሽኖችና የስራ ሂደት ቪዲዮ</Text>
            <Text style={styles.videoBannerSubtitle}>በማሽን ስራ ላይ ያለ ማብራሪያ ለመመልከት ይጫኑ</Text>
          </View>
        </TouchableOpacity>

        {/* Business Title & Badges */}
        <View style={styles.metaCard}>
          <View style={styles.badgeRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryBadgeText}>{business.category}</Text>
            </View>
            <View style={styles.cityBadge}>
              <Ionicons name="location" size={13} color={THEME.colors.primary} />
              <Text style={styles.cityBadgeText}>{business.city}</Text>
            </View>
          </View>

          <Text style={styles.name}>{business.name}</Text>
          {business.englishName ? (
            <Text style={styles.englishName}>{business.englishName}</Text>
          ) : null}

          {/* Capital Box */}
          <View style={styles.capitalCard}>
            <View style={styles.capitalIcon}>
              <Ionicons name="cash-outline" size={24} color="#92400e" />
            </View>
            <View>
              <Text style={styles.capitalCardLabel}>ግምታዊ የመነሻ ካፒታል (ETB)</Text>
              <Text style={styles.capitalCardValue}>{business.estimatedCapitalETB}</Text>
              <Text style={styles.capitalCardNote}>
                * 20% የራስ ድርሻ (ከ{Math.round(business.minCapital * 0.2).toLocaleString()} ብር ጀምሮ) + 80% የሊዝ ፋይናንስ
              </Text>
            </View>
          </View>

          {/* Quick Contact & Action Buttons */}
          <View style={styles.actionButtonsRow}>
            <TouchableOpacity style={styles.primaryCallBtn} onPress={handleCall} activeOpacity={0.8}>
              <Ionicons name="call" size={18} color="#ffffff" />
              <Text style={styles.primaryCallBtnText}>በስልክ ደውል</Text>
            </TouchableOpacity>

            {business.website && (
              <TouchableOpacity style={styles.secondaryWebBtn} onPress={handleWebsite} activeOpacity={0.8}>
                <Ionicons name="globe-outline" size={18} color={THEME.colors.primary} />
                <Text style={styles.secondaryWebBtnText}>ድረ-ገጽ</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Detailed Description */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeadingRow}>
            <Ionicons name="information-circle-outline" size={20} color={THEME.colors.primary} />
            <Text style={styles.sectionHeading}>ስለ ንግድ ስራው አጠቃላይ መረጃ</Text>
          </View>
          <Text style={styles.descriptionText}>{business.description}</Text>
        </View>

        {/* Required Machinery Table */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeadingRow}>
            <Ionicons name="cog-outline" size={20} color={THEME.colors.primary} />
            <Text style={styles.sectionHeading}>የሚያስፈልጉ የማምረቻ ማሽኖች ዝርዝር</Text>
          </View>

          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.tableCol, styles.colMachine, styles.tableHeaderTitle]}>የማሽኑ ስም</Text>
              <Text style={[styles.tableCol, styles.colSpec, styles.tableHeaderTitle]}>ስፔሲፊኬሽን</Text>
              <Text style={[styles.tableCol, styles.colPrice, styles.tableHeaderTitle]}>ግምት (ብር)</Text>
            </View>

            {business.machinery.map((m, idx) => (
              <View
                key={idx}
                style={[styles.tableRow, idx % 2 === 1 && styles.tableRowEven]}
              >
                <Text style={[styles.tableCol, styles.colMachine, styles.tableCellBold]}>
                  {m.name}
                </Text>
                <Text style={[styles.tableCol, styles.colSpec, styles.tableCell]}>
                  {m.spec}
                </Text>
                <Text style={[styles.tableCol, styles.colPrice, styles.tableCellPrice]}>
                  {m.estimatedCostETB || 'በጥያቄ'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Raw Materials Checklist */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeadingRow}>
            <Ionicons name="cube-outline" size={20} color={THEME.colors.primary} />
            <Text style={styles.sectionHeading}>የሚያስፈልጉ ጥሬ ዕቃዎች (Raw Materials)</Text>
          </View>
          <View style={styles.checkList}>
            {business.rawMaterials.map((mat, idx) => (
              <View key={idx} style={styles.checkItem}>
                <Ionicons name="checkmark-circle" size={18} color={THEME.colors.success} />
                <Text style={styles.checkItemText}>{mat}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Steps to Start */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeadingRow}>
            <Ionicons name="trail-sign-outline" size={20} color={THEME.colors.primary} />
            <Text style={styles.sectionHeading}>ንግዱን ለመጀመር የደረጃ በደረጃ ቅደም ተከተል</Text>
          </View>

          <View style={styles.stepsList}>
            {business.stepsToStart.map((step, idx) => (
              <View key={idx} style={styles.stepRow}>
                <View style={styles.stepNumberBadge}>
                  <Text style={styles.stepNumberText}>{idx + 1}</Text>
                </View>
                <Text style={styles.stepRowText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Bottom CTA for Business Plan & Customer Guides */}
        <View style={styles.guideCTAContainer}>
          <TouchableOpacity
            style={styles.guideCTA}
            onPress={() => navigation.navigate('GuideDetail', { guideId: 'business-plan' })}
            activeOpacity={0.85}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.guideCTATitle}>የቢዝነስ ፕላንና የሊዝ መመሪያ</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={THEME.colors.accent} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.guideCTA, styles.guideCTACustomers]}
            onPress={() => navigation.navigate('GuideDetail', { guideId: 'customers' })}
            activeOpacity={0.85}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.guideCTATitle}>ደንበኞችን ማፍራትና ገበያ መቆጣጠር</Text>
            </View>
            <Ionicons name="people" size={18} color={THEME.colors.accent} />
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Video Modal */}
      {videoModalOpen && (
        <VideoPlayerModal
          visible={videoModalOpen}
          videoId={business.videoId}
          title={business.name}
          onClose={() => setVideoModalOpen(false)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerBtn: {
    padding: 6,
  },
  content: {
    padding: THEME.spacing.lg,
  },
  videoBanner: {
    backgroundColor: '#0f172a',
    borderRadius: THEME.borderRadius.lg,
    height: 160,
    marginBottom: THEME.spacing.lg,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  videoBannerOverlay: {
    alignItems: 'center',
    padding: 16,
  },
  playCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: THEME.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    ...THEME.shadows.glow,
  },
  videoBannerTitle: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
  videoBannerSubtitle: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 2,
  },
  metaCard: {
    backgroundColor: '#ffffff',
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: THEME.spacing.lg,
    ...THEME.shadows.card,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.sm,
  },
  categoryBadgeText: {
    color: THEME.colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  cityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.sm,
  },
  cityBadgeText: {
    color: THEME.colors.textSecondary,
    fontSize: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  englishName: {
    fontSize: 13,
    color: THEME.colors.textMuted,
    marginBottom: 12,
  },
  capitalCard: {
    flexDirection: 'row',
    backgroundColor: '#fef3c7',
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    gap: 12,
    alignItems: 'center',
    marginVertical: 12,
  },
  capitalIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fde68a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  capitalCardLabel: {
    fontSize: 11,
    color: '#92400e',
    fontWeight: '600',
  },
  capitalCardValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#78350f',
  },
  capitalCardNote: {
    fontSize: 10,
    color: '#92400e',
    marginTop: 2,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  primaryCallBtn: {
    flex: 1,
    backgroundColor: THEME.colors.primary,
    paddingVertical: 12,
    borderRadius: THEME.borderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryCallBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryWebBtn: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ffffff',
  },
  secondaryWebBtnText: {
    color: THEME.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: THEME.spacing.lg,
    ...THEME.shadows.card,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  descriptionText: {
    fontSize: 14,
    color: THEME.colors.textSecondary,
    lineHeight: 22,
  },
  table: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.sm,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  tableHeaderTitle: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  tableRowEven: {
    backgroundColor: '#f8fafc',
  },
  tableCol: {
    paddingHorizontal: 4,
  },
  colMachine: {
    flex: 2,
  },
  colSpec: {
    flex: 2,
  },
  colPrice: {
    flex: 1.5,
    textAlign: 'right',
  },
  tableCellBold: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  tableCell: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
  },
  tableCellPrice: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400e',
    textAlign: 'right',
  },
  checkList: {
    gap: 8,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkItemText: {
    fontSize: 13,
    color: THEME.colors.textPrimary,
    flex: 1,
  },
  stepsList: {
    gap: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepNumberBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: THEME.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  stepRowText: {
    fontSize: 13,
    color: THEME.colors.textPrimary,
    flex: 1,
  },
  guideCTAContainer: {
    gap: 8,
  },
  guideCTA: {
    backgroundColor: THEME.colors.primary,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  guideCTACustomers: {
    backgroundColor: '#0e2642',
    borderColor: 'rgba(217, 139, 15, 0.4)',
  },
  guideCTATitle: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
});

