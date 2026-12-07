import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Header } from '../components/Header';
import { SearchDock } from '../components/SearchDock';
import { BusinessCard } from '../components/BusinessCard';
import { VideoPlayerModal } from '../components/VideoPlayerModal';
import { BUSINESSES } from '../data/businesses';
import { StorageService } from '../services/storage';
import { THEME } from '../constants/theme';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [activeVideo, setActiveVideo] = useState<{ id: string; title: string } | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    const list = await StorageService.getBookmarks();
    setBookmarks(list);
  };

  const handleToggleBookmark = async (id: number) => {
    await StorageService.toggleBookmark(id);
    await loadBookmarks();
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBookmarks();
    setRefreshing(false);
  };

  // Filter directly by search query - no cluttered filter rows
  const filteredBusinesses = useMemo(() => {
    if (!searchQuery.trim()) {
      return BUSINESSES;
    }
    const q = searchQuery.toLowerCase().trim();
    return BUSINESSES.filter(
      b =>
        b.name.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        (b.englishName && b.englishName.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <View style={styles.container}>
      {/* Mobile Header */}
      <Header />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Clean Mobile Search Bar */}
        <SearchDock
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmit={() => {}}
          placeholder="ማምረቻ ወይም ማሽን ይፈልጉ (ምሳሌ፡ ቲማቲም)..."
        />

        {/* Quick Access to Key Knowledge (Get Customers & Business Plan) */}
        <View style={styles.quickGuidesRow}>
          <TouchableOpacity
            style={[styles.guideCardHalf, styles.guideCardHighlight]}
            onPress={() => navigation.navigate('GuideDetail', { guideId: 'customers' })}
            activeOpacity={0.85}
          >
            <View style={styles.customerIconCircle}>
              <Ionicons name="people" size={16} color={THEME.colors.accent} />
            </View>
            <Text style={styles.guideCardTitle}>ደንበኞችን ማፍራት</Text>
            <Ionicons name="chevron-forward" size={15} color="#94a3b8" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.guideCardHalf}
            onPress={() => navigation.navigate('GuideDetail', { guideId: 'business-plan' })}
            activeOpacity={0.85}
          >
            <View style={styles.guideIconCircle}>
              <Ionicons name="document-text-outline" size={16} color={THEME.colors.primary} />
            </View>
            <Text style={styles.guideCardTitle}>የቢዝነስ ፕላን</Text>
            <Ionicons name="chevron-forward" size={15} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        {/* Feed Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            የማምረቻ ስራዎች ({filteredBusinesses.length})
          </Text>
          {searchQuery.trim().length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.resetBtn}>
              <Ionicons name="close-circle-outline" size={14} color={THEME.colors.accent} />
              <Text style={styles.resetText}>አጽዳ</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Filtered Business Cards */}
        <View style={styles.cardsList}>
          {filteredBusinesses.map(business => (
            <BusinessCard
              key={business.id}
              business={business}
              onPress={() => navigation.navigate('BusinessDetail', { businessId: business.id })}
              onWatchVideo={() =>
                setActiveVideo({ id: business.videoId, title: business.name })
              }
              isBookmarked={bookmarks.includes(business.id)}
              onToggleBookmark={() => handleToggleBookmark(business.id)}
            />
          ))}

          {filteredBusinesses.length === 0 && (
            <View style={styles.emptyBox}>
              <Ionicons name="search-outline" size={36} color="#94a3b8" />
              <Text style={styles.emptyTitle}>ምንም ማምረቻ አልተገኘም</Text>
              <TouchableOpacity style={styles.emptyResetBtn} onPress={() => setSearchQuery('')}>
                <Text style={styles.emptyResetText}>ሁሉንም አሳይ</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={{ height: 28 }} />
      </ScrollView>

      {/* Video Modal Player */}
      {activeVideo && (
        <VideoPlayerModal
          visible={!!activeVideo}
          videoId={activeVideo.id}
          title={activeVideo.title}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  quickGuidesRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    marginTop: 6,
    marginBottom: 6,
  },
  guideCardHalf: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  guideCardHighlight: {
    borderColor: '#fde68a',
    backgroundColor: '#fffdf5',
  },
  guideCardTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0f172a',
    flex: 1,
  },
  guideIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  customerIconCircle: {
    backgroundColor: '#fef3c7',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 14,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  resetText: {
    fontSize: 12,
    color: THEME.colors.accent,
    fontWeight: '700',
  },
  cardsList: {
    paddingHorizontal: 16,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 36,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },
  emptyResetBtn: {
    backgroundColor: THEME.colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    marginTop: 4,
  },
  emptyResetText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
});
