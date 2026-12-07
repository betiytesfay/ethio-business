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
import { Header } from '../components/Header';
import { GUIDES } from '../data/guides';
import { StorageService } from '../services/storage';
import { Guide } from '../types';
import { THEME } from '../constants/theme';

export const GuideDetailScreen: React.FC = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { guideId } = route.params;

  const [guide, setGuide] = useState<Guide | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const found = GUIDES.find(g => g.id === guideId);
    if (found) {
      setGuide(found);
    }
    checkStatus();
  }, [guideId]);

  const checkStatus = async () => {
    const progress = await StorageService.getGuideProgress();
    setIsCompleted(!!progress[guideId]?.completed);
  };

  const handleToggleCompleted = async () => {
    const newStatus = !isCompleted;
    setIsCompleted(newStatus);
    await StorageService.saveGuideProgress(guideId, newStatus);
  };

  const handleShare = async () => {
    if (!guide) return;
    try {
      await Share.share({
        title: guide.title,
        message: `${guide.title}\nበeBizRec መተግበሪያ ላይ ሙሉውን ያንብቡ።`,
      });
    } catch (e) {
      console.error(e);
    }
  };

  const currentIndex = GUIDES.findIndex(g => g.id === guideId);
  const nextGuide = GUIDES[(currentIndex + 1) % GUIDES.length];

  if (!guide) {
    return (
      <View style={styles.center}>
        <Text>መመሪያው እየተጫነ ነው...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title={guide.title}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={handleShare} style={styles.headerBtn}>
              <Ionicons name="share-social-outline" size={20} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleToggleCompleted} style={styles.headerBtn}>
              <Ionicons
                name={isCompleted ? 'checkmark-circle' : 'checkmark-circle-outline'}
                size={22}
                color={isCompleted ? '#34d399' : '#ffffff'}
              />
            </TouchableOpacity>
          </View>
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Title Card - Clean Title Only */}
        <View style={styles.titleCard}>
          <Text style={styles.title}>{guide.title}</Text>

          <View style={styles.statusRow}>
            <TouchableOpacity
              style={[styles.completionBtn, isCompleted && styles.completionBtnActive]}
              onPress={handleToggleCompleted}
              activeOpacity={0.8}
            >
              <Ionicons
                name={isCompleted ? 'checkmark-circle' : 'ellipse-outline'}
                size={14}
                color={isCompleted ? '#065f46' : THEME.colors.textSecondary}
              />
              <Text style={[styles.completionBtnText, isCompleted && styles.completionBtnTextActive]}>
                {isCompleted ? 'ተነቧል' : 'እንደተነበበ ምልክት አድርግ'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Table of Contents */}
        <View style={styles.tocCard}>
          <Text style={styles.tocHeading}>የይዘት ማውጫ</Text>
          {guide.sections.map((sec, idx) => (
            <View key={idx} style={styles.tocItem}>
              <Ionicons name="ellipse" size={5} color={THEME.colors.accent} style={{ marginTop: 6, marginRight: 6 }} />
              <Text style={styles.tocText}>{sec.title}</Text>
            </View>
          ))}
        </View>

        {/* Detailed Sections */}
        {guide.sections.map((sec, idx) => (
          <View key={idx} style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>{sec.title}</Text>
            <Text style={styles.sectionContent}>{sec.content}</Text>

            {/* Horizontally scrollable table so it never overflows the mobile shell */}
            {sec.tableData && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tableScroll}>
                <View style={styles.tableWrapper}>
                  <View style={styles.tableHeader}>
                    {sec.tableData.headers.map((h, hIdx) => (
                      <Text
                        key={hIdx}
                        style={[
                          styles.tableCol,
                          hIdx === 0 && { width: 120 },
                          hIdx === 1 && { width: 150 },
                          hIdx === 2 && { width: 100 },
                          styles.tableHeaderCell,
                        ]}
                      >
                        {h}
                      </Text>
                    ))}
                  </View>
                  {sec.tableData.rows.map((row, rIdx) => (
                    <View
                      key={rIdx}
                      style={[styles.tableRow, rIdx % 2 === 1 && styles.tableRowAlt]}
                    >
                      {row.map((cell, cIdx) => (
                        <Text
                          key={cIdx}
                          style={[
                            styles.tableCol,
                            cIdx === 0 && { width: 120 },
                            cIdx === 1 && { width: 150 },
                            cIdx === 2 && { width: 100 },
                            styles.tableCell,
                            cIdx === 0 && styles.tableCellBold,
                            cIdx === row.length - 1 && styles.tableCellPrice,
                          ]}
                        >
                          {cell}
                        </Text>
                      ))}
                    </View>
                  ))}
                </View>
              </ScrollView>
            )}

            {/* Tips if present */}
            {sec.tips && sec.tips.length > 0 && (
              <View style={styles.tipsBox}>
                <Ionicons name="bulb-outline" size={16} color={THEME.colors.accent} />
                <View style={styles.tipsContent}>
                  {sec.tips.map((tip, tIdx) => (
                    <View key={tIdx} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginVertical: 2 }}>
                      <Ionicons name="checkmark" size={12} color={THEME.colors.accent} />
                      <Text style={styles.tipText}>{tip}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        ))}

        {/* Cyclical "Next Guide" Button */}
        <TouchableOpacity
          style={styles.nextGuideBtn}
          onPress={() =>
            navigation.replace('GuideDetail', { guideId: nextGuide.id })
          }
          activeOpacity={0.85}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.nextGuideLabel}>ቀጣይ መመሪያ</Text>
            <Text style={styles.nextGuideTitle} numberOfLines={1}>{nextGuide.title}</Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color="#ffffff" />
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    width: '100%',
    maxWidth: '100%',
    overflow: 'hidden',
  },
  scroll: {
    flex: 1,
    width: '100%',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    gap: 10,
  },
  headerBtn: {
    padding: 4,
  },
  content: {
    padding: 14,
    width: '100%',
    maxWidth: '100%',
  },
  titleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  completionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
  },
  completionBtnActive: {
    backgroundColor: '#d1fae5',
  },
  completionBtnText: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
  },
  completionBtnTextActive: {
    color: '#065f46',
    fontWeight: '700',
  },
  tocCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  tocHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.primary,
    marginBottom: 6,
  },
  tocItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 2,
  },
  tocText: {
    fontSize: 12,
    color: '#475569',
    flex: 1,
    lineHeight: 18,
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  sectionContent: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 20,
  },
  tableScroll: {
    marginTop: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  tableWrapper: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  tableHeaderCell: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  tableRowAlt: {
    backgroundColor: '#f8fafc',
  },
  tableCol: {
    paddingHorizontal: 4,
  },
  tableCell: {
    fontSize: 11,
    color: '#475569',
  },
  tableCellBold: {
    fontWeight: '700',
    color: '#0f172a',
  },
  tableCellPrice: {
    color: '#92400e',
    fontWeight: '700',
    textAlign: 'right',
  },
  tipsBox: {
    marginTop: 10,
    backgroundColor: '#fffbeb',
    borderRadius: 8,
    padding: 10,
    flexDirection: 'row',
    gap: 8,
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.accent,
  },
  tipsContent: {
    flex: 1,
  },
  tipText: {
    fontSize: 12,
    color: '#92400e',
    lineHeight: 16,
    flex: 1,
  },
  nextGuideBtn: {
    backgroundColor: THEME.colors.primary,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  nextGuideLabel: {
    color: '#94a3b8',
    fontSize: 10,
  },
  nextGuideTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
});
