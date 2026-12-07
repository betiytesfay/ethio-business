import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { Header } from '../components/Header';
import { INSTITUTIONS, COMMERCIAL_LAWS, LEASE_FINANCING_SECTIONS } from '../data/institutions';
import { THEME } from '../constants/theme';
import { Institution } from '../types';

interface SquircleItem {
  id: number;
  label: string;
  icon: any;
  institution: Institution;
}

export const ResourcesScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mfi' | 'lease' | 'laws'>('mfi');

  // Track expanded institution ID for inline accordion expansion
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Track expanded lease section ID for inline accordion expansion
  const [expandedLeaseId, setExpandedLeaseId] = useState<string | null>(null);

  const toggleLeaseExpand = (id: string) => {
    setExpandedLeaseId(prev => (prev === id ? null : id));
  };

  // Distinct solid filled icon per institution ID
  const getInstitutionIcon = (id: number): any => {
    switch (id) {
      case 1:
        return 'wallet';      // Nisir MFI
      case 2:
        return 'business';    // Development Bank of Ethiopia (DBE)
      case 3:
        return 'people';      // Peace MFI (women & youth focus)
      case 4:
        return 'leaf';        // Wasasa MFI (agro-processing)
      case 5:
        return 'briefcase';   // Addis Credit & Saving
      case 6:
        return 'trending-up'; // Harbu MFI (value-added growth)
      default:
        return 'wallet';
    }
  };

  // Squircle icon configuration matching each institution's distinct icon
  const squircleInstitutions: SquircleItem[] = [
    {
      id: 1,
      label: 'ንስር (Nisir)',
      icon: getInstitutionIcon(1),
      institution: INSTITUTIONS[0],
    },
    {
      id: 2,
      label: 'ልማት ባንክ',
      icon: getInstitutionIcon(2),
      institution: INSTITUTIONS[1],
    },
    {
      id: 3,
      label: 'ፒስ (Peace)',
      icon: getInstitutionIcon(3),
      institution: INSTITUTIONS[2],
    },
    {
      id: 5,
      label: 'አዲስ ብድር',
      icon: getInstitutionIcon(5),
      institution: INSTITUTIONS[4],
    },
    {
      id: 4,
      label: 'ዋሳሳ (Wasasa)',
      icon: getInstitutionIcon(4),
      institution: INSTITUTIONS[3],
    },
    {
      id: 6,
      label: 'ሃርቡ (Harbu)',
      icon: getInstitutionIcon(6),
      institution: INSTITUTIONS[5],
    },
  ];

  const toggleExpand = (id: number) => {
    // If already expanded, minimize it (null); otherwise expand this id
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleDial = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleWeb = (url?: string) => {
    if (url) Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Header title="ተቋማትና ፋይናንስ" />

      {/* Main Category Tabs */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'mfi' && styles.tabItemActive]}
          onPress={() => setActiveTab('mfi')}
        >
          <Text style={[styles.tabText, activeTab === 'mfi' && styles.tabTextActive]}>
            የብድር ተቋማት
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'lease' && styles.tabItemActive]}
          onPress={() => setActiveTab('lease')}
        >
          <Text style={[styles.tabText, activeTab === 'lease' && styles.tabTextActive]}>
            የሊዝ ፋይናንስ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'laws' && styles.tabItemActive]}
          onPress={() => setActiveTab('laws')}
        >
          <Text style={[styles.tabText, activeTab === 'laws' && styles.tabTextActive]}>
            የንግድ ህጎች
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Tab 1: MFI Institutions with Interactive Squircles + Inline Accordion */}
        {activeTab === 'mfi' && (
          <View>
            <Text style={styles.sectionHeaderTitle}>የተቋማት ምርጫ</Text>

            {/* Squircle Icons Row */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.squirclesRow}
            >
              {squircleInstitutions.map(item => {
                const isExpanded = expandedId === item.id;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.squircleWrap}
                    onPress={() => toggleExpand(item.id)}
                    activeOpacity={0.8}
                  >
                    <View
                      style={[
                        styles.squircleBtn,
                        isExpanded && styles.squircleBtnActive,
                      ]}
                    >
                      <Ionicons
                        name={item.icon}
                        size={26}
                        color={isExpanded ? THEME.colors.accent : '#ffffff'}
                      />
                    </View>
                    <Text
                      style={[
                        styles.squircleLabel,
                        isExpanded && styles.squircleLabelActive,
                      ]}
                      numberOfLines={1}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Expandable Accordion List */}
            <Text style={styles.allInstitutionsTitle}>የተቋማት ዝርዝር</Text>

            {INSTITUTIONS.map(inst => {
              const isExpanded = expandedId === inst.id;
              return (
                <View
                  key={inst.id}
                  style={[
                    styles.accordionCard,
                    isExpanded && styles.accordionCardExpanded,
                  ]}
                >
                  {/* Clickable Header Row */}
                  <TouchableOpacity
                    style={styles.accordionHeader}
                    onPress={() => toggleExpand(inst.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.accordionHeaderLeft}>
                      <View
                        style={[
                          styles.compactIcon,
                          isExpanded && styles.compactIconActive,
                        ]}
                      >
                        <Ionicons
                          name={getInstitutionIcon(inst.id)}
                          size={18}
                          color={isExpanded ? THEME.colors.accent : THEME.colors.primary}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.compactName}>{inst.name}</Text>
                      </View>
                    </View>

                    {/* Vector Icon Chevron (Reverses on expand) */}
                    <View style={styles.chevronBox}>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={18}
                        color={isExpanded ? THEME.colors.accent : '#94a3b8'}
                      />
                    </View>
                  </TouchableOpacity>

                  {/* Inline Expanded Content (Location shown ONLY here) */}
                  {isExpanded && (
                    <View style={styles.expandedBody}>
                      {/* Location Address (Shown only when expanded) */}
                      <View style={styles.expandedLocationRow}>
                        <Ionicons name="location-outline" size={14} color={THEME.colors.accent} />
                        <Text style={styles.expandedLocationText}>{inst.address}</Text>
                      </View>

                      <View style={styles.specsBox}>
                        <View style={styles.specRow}>
                          <Text style={styles.specLabel}>የብድር ትኩረት:</Text>
                          <Text style={styles.specVal}>{inst.financingFocus}</Text>
                        </View>
                        <View style={styles.specRow}>
                          <Text style={styles.specLabel}>የራስ ድርሻ ቁጠባ:</Text>
                          <Text style={styles.specEquityVal}>{inst.equityRequirement}</Text>
                        </View>
                        {inst.maxLoanAmount ? (
                          <View style={styles.specRow}>
                            <Text style={styles.specLabel}>የብድር መጠን ገደብ:</Text>
                            <Text style={styles.specVal}>{inst.maxLoanAmount}</Text>
                          </View>
                        ) : null}
                      </View>

                      {/* Action Call & Web Buttons */}
                      <View style={styles.actionRow}>
                        <TouchableOpacity
                          style={styles.callBtn}
                          onPress={() => handleDial(inst.phone)}
                          activeOpacity={0.8}
                        >
                          <Ionicons name="call" size={15} color="#ffffff" />
                          <Text style={styles.callBtnText}>{inst.phone}</Text>
                        </TouchableOpacity>

                        {inst.website && (
                          <TouchableOpacity
                            style={styles.webBtn}
                            onPress={() => handleWeb(inst.website)}
                            activeOpacity={0.8}
                          >
                            <Ionicons name="globe-outline" size={15} color={THEME.colors.primary} />
                            <Text style={styles.webBtnText}>ድረ-ገጽ</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* Tab 2: Lease Financing */}
        {activeTab === 'lease' && (
          <View>
            {/* Top 80/20 Formula Banner */}
            <View style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <Ionicons name="cube-outline" size={20} color={THEME.colors.accent} />
                <Text style={styles.cardTitle}>የ80/20 የማሽነሪ ሊዝ ፋይናንስ ቀመር</Text>
              </View>

              <View style={styles.formulaBox}>
                <View style={styles.formulaItem}>
                  <Text style={styles.formulaPercent}>20%</Text>
                  <Text style={styles.formulaLabel}>የስራ ፈጣሪው የቁጠባ ድርሻ</Text>
                </View>
                <View style={styles.formulaIconWrap}>
                  <Ionicons name="add" size={20} color={THEME.colors.primary} />
                </View>
                <View style={styles.formulaItem}>
                  <Text style={styles.formulaPercent}>80%</Text>
                  <Text style={styles.formulaLabel}>በባንክ የሚሸፈን የማሽን ሊዝ</Text>
                </View>
              </View>
            </View>

            <Text style={styles.allInstitutionsTitle}>የሊዝ ፋይናንሲንግ እና ብድር ዝርዝር</Text>

            {/* Expandable Lease Financing Sections */}
            {LEASE_FINANCING_SECTIONS.map(sec => {
              const isExpanded = expandedLeaseId === sec.id;
              return (
                <View
                  key={sec.id}
                  style={[
                    styles.accordionCard,
                    isExpanded && styles.accordionCardExpanded,
                  ]}
                >
                  {/* Clickable Header Row - Strictly Title Only when collapsed */}
                  <TouchableOpacity
                    style={styles.accordionHeader}
                    onPress={() => toggleLeaseExpand(sec.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.accordionHeaderLeft}>
                      <View
                        style={[
                          styles.compactIcon,
                          isExpanded && styles.compactIconActive,
                        ]}
                      >
                        <Ionicons
                          name={sec.icon as any}
                          size={18}
                          color={isExpanded ? THEME.colors.accent : THEME.colors.primary}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.compactName}>{sec.title}</Text>
                      </View>
                    </View>

                    {/* Vector Chevron (Reverses on expand) */}
                    <View style={styles.chevronBox}>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={18}
                        color={isExpanded ? THEME.colors.accent : '#94a3b8'}
                      />
                    </View>
                  </TouchableOpacity>

                  {/* Inline Expanded Content */}
                  {isExpanded && (
                    <View style={styles.expandedBody}>
                      {sec.intro ? (
                        <Text style={styles.leaseIntroText}>{sec.intro}</Text>
                      ) : null}

                      {/* Priority Points / Bullet Points */}
                      {sec.points && (
                        <View style={[styles.bulletList, { marginTop: 8 }]}>
                          {sec.points.map((pt, pIdx) => (
                            <View key={pIdx} style={styles.bulletRow}>
                              <Ionicons
                                name="checkmark-circle"
                                size={15}
                                color={THEME.colors.accent}
                              />
                              <Text style={styles.bulletItem}>{pt}</Text>
                            </View>
                          ))}
                        </View>
                      )}

                      {/* Structured Subsections (e.g. Executive Summary & Project Background) */}
                      {sec.subsections && (
                        <View style={{ gap: 8, marginTop: 10 }}>
                          {sec.subsections.map((sub, sIdx) => (
                            <View key={sIdx} style={styles.subsectionCard}>
                              <Text style={styles.subsectionTitle}>{sub.subtitle}</Text>
                              <Text style={styles.subsectionText}>{sub.text}</Text>
                            </View>
                          ))}
                        </View>
                      )}

                      {/* Official Read More Web Link */}
                      {sec.externalUrl && (
                        <TouchableOpacity
                          style={styles.leaseLinkBtn}
                          onPress={() => handleWeb(sec.externalUrl)}
                          activeOpacity={0.8}
                        >
                          <Ionicons name="open-outline" size={15} color="#ffffff" />
                          <Text style={styles.leaseLinkText}>ተጨማሪ በድረ-ገጽ ያንብቡ</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* Tab 3: Commercial Laws */}
        {activeTab === 'laws' && (
          <View>
            {COMMERCIAL_LAWS.map(law => (
              <View key={law.id} style={styles.card}>
                <View style={styles.cardHeaderRow}>
                  <Ionicons name="document-text" size={20} color={THEME.colors.primary} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{law.title}</Text>
                    {law.referenceNumber ? (
                      <Text style={styles.lawRef}>{law.referenceNumber}</Text>
                    ) : null}
                  </View>
                </View>

                <Text style={styles.cardBody}>{law.summary}</Text>

                <Text style={styles.sectionSubtitle}>ቁልፍ ድንጋጌዎች</Text>
                <View style={styles.bulletList}>
                  {law.keyPoints.map((pt, pIdx) => (
                    <View key={pIdx} style={styles.bulletRow}>
                      <Ionicons name="checkmark-circle" size={15} color={THEME.colors.accent} />
                      <Text style={styles.bulletItem}>{pt}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: THEME.colors.accent,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  tabTextActive: {
    color: THEME.colors.primary,
    fontWeight: '800',
  },
  content: {
    padding: 16,
  },
  sectionHeaderTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  squirclesRow: {
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 14,
  },
  squircleWrap: {
    alignItems: 'center',
    width: 68,
  },
  squircleBtn: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#0e2642',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0e2642',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  squircleBtnActive: {
    borderColor: THEME.colors.accent,
    backgroundColor: '#14365c',
  },
  squircleLabel: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  squircleLabelActive: {
    color: THEME.colors.primary,
    fontWeight: '800',
  },
  allInstitutionsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748b',
    marginTop: 4,
    marginBottom: 10,
  },
  accordionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  accordionCardExpanded: {
    borderColor: THEME.colors.accent,
    shadowOpacity: 0.08,
  },
  accordionHeader: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accordionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  chevronBox: {
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactIconActive: {
    backgroundColor: '#fffbeb',
  },
  compactName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  compactCity: {
    fontSize: 11,
    color: '#64748b',
  },
  expandedBody: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 10,
  },
  expandedLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  expandedLocationText: {
    fontSize: 12,
    color: THEME.colors.primary,
    fontWeight: '600',
    flex: 1,
  },
  specsBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    gap: 6,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  specLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
  },
  specVal: {
    fontSize: 11,
    color: '#0f172a',
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'right',
  },
  specEquityVal: {
    fontSize: 11,
    color: THEME.colors.accent,
    fontWeight: '800',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  callBtn: {
    flex: 1,
    backgroundColor: THEME.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 8,
  },
  callBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  webBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ffffff',
  },
  webBtnText: {
    color: THEME.colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  lawRef: {
    fontSize: 11,
    color: THEME.colors.accent,
    fontWeight: '600',
    marginTop: 2,
  },
  cardBody: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 12,
  },
  formulaBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  formulaItem: {
    alignItems: 'center',
    flex: 1,
  },
  formulaPercent: {
    fontSize: 20,
    fontWeight: '900',
    color: THEME.colors.accent,
  },
  formulaLabel: {
    fontSize: 10,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 2,
  },
  formulaIconWrap: {
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionSubtitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  bulletList: {
    gap: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bulletItem: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
    flex: 1,
  },
  leaseIntroText: {
    fontSize: 12,
    color: '#334155',
    lineHeight: 18,
    marginBottom: 4,
  },
  subsectionCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  subsectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.primary,
    marginBottom: 4,
  },
  subsectionText: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
  },
  leaseLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.colors.primary,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
    gap: 6,
  },
  leaseLinkText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
});
