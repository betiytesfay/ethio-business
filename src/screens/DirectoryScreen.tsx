import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Header } from '../components/Header';
import { SearchDock } from '../components/SearchDock';
import { BusinessCard } from '../components/BusinessCard';
import { VideoPlayerModal } from '../components/VideoPlayerModal';
import { CATEGORIES, ETHIOPIAN_CITIES } from '../data/categories';
import { ApiService } from '../services/api';
import { StorageService } from '../services/storage';
import { Business } from '../types';
import { THEME } from '../constants/theme';

export const DirectoryScreen: React.FC = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const initialSearch = route.params?.initialSearch || '';
  const initialCategory = route.params?.initialCategory || '';

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCity, setSelectedCity] = useState('ሁሉም ከተሞች (All Cities)');
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(false);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [activeVideo, setActiveVideo] = useState<{ id: string; title: string } | null>(null);
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  useEffect(() => {
    fetchBusinesses();
    loadBookmarks();
  }, [selectedCategory, selectedCity]);

  const loadBookmarks = async () => {
    const list = await StorageService.getBookmarks();
    setBookmarks(list);
  };

  const handleToggleBookmark = async (id: number) => {
    await StorageService.toggleBookmark(id);
    await loadBookmarks();
  };

  const fetchBusinesses = async () => {
    setLoading(true);
    const res = await ApiService.getBusinesses({
      search,
      category: selectedCategory,
      city: selectedCity,
    });
    setBusinesses(res.businesses);
    setLoading(false);
  };

  const handleSearchSubmit = () => {
    fetchBusinesses();
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedCity('ሁሉም ከተሞች (All Cities)');
  };

  return (
    <View style={styles.container}>
      <Header title="የማምረቻ ማውጫ" />

      {/* Search Bar with filter toggle */}
      <SearchDock
        value={search}
        onChangeText={setSearch}
        onSubmit={handleSearchSubmit}
        onFilterPress={() => setFilterModalVisible(true)}
      />

      {/* Active Filter Indicators */}
      <View style={styles.activeFiltersRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterPills}>
          {selectedCategory ? (
            <TouchableOpacity
              style={styles.activePill}
              onPress={() => setSelectedCategory('')}
            >
              <Text style={styles.activePillText}>{selectedCategory}</Text>
              <Ionicons name="close-circle" size={14} color="#ffffff" />
            </TouchableOpacity>
          ) : null}

          {selectedCity && selectedCity !== 'ሁሉም ከተሞች (All Cities)' ? (
            <TouchableOpacity
              style={styles.activePill}
              onPress={() => setSelectedCity('ሁሉም ከተሞች (All Cities)')}
            >
              <Text style={styles.activePillText}>{selectedCity}</Text>
              <Ionicons name="close-circle" size={14} color="#ffffff" />
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            style={styles.openFilterBtn}
            onPress={() => setFilterModalVisible(true)}
          >
            <Ionicons name="filter" size={13} color={THEME.colors.primary} />
            <Text style={styles.openFilterBtnText}>ከተማና ዘርፍ ምረጥ</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Result Count and Reset */}
      <View style={styles.resultsBar}>
        <Text style={styles.resultsCount}>
          የተገኙ ማምረቻዎች፡ <Text style={styles.resultsBold}>{businesses.length}</Text>
        </Text>
        {(selectedCategory || (selectedCity && selectedCity !== 'ሁሉም ከተሞች (All Cities)') || search) ? (
          <TouchableOpacity onPress={resetFilters}>
            <Text style={styles.resetText}>ሁሉንም አጽዳ</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Business List */}
      <FlatList
        data={businesses}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <BusinessCard
            business={item}
            onPress={() => navigation.navigate('BusinessDetail', { businessId: item.id })}
            onWatchVideo={() => setActiveVideo({ id: item.videoId, title: item.name })}
            isBookmarked={bookmarks.includes(item.id)}
            onToggleBookmark={() => handleToggleBookmark(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={48} color={THEME.colors.borderDark} />
            <Text style={styles.emptyTitle}>ምንም ማምረቻ አልተገኘም</Text>
            <Text style={styles.emptySubtitle}>እባክዎ የተለየ የፍለጋ ቃል ወይም ከተማ ይሞክሩ።</Text>
            <TouchableOpacity style={styles.emptyBtn} onPress={resetFilters}>
              <Text style={styles.emptyBtnText}>ሁሉንም ማምረቻዎች አሳይ</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {/* Filter Bottom Sheet Modal */}
      <Modal visible={filterModalVisible} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>የማጣሪያ መስፈርቶች</Text>
              <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                <Ionicons name="close" size={24} color={THEME.colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.modalContent}>
              {/* City Filter */}
              <Text style={styles.modalSectionTitle}>በኢትዮጵያ ከተሞች ይለዩ</Text>
              <View style={styles.chipGrid}>
                {ETHIOPIAN_CITIES.map(city => {
                  const isSelected = selectedCity === city;
                  return (
                    <TouchableOpacity
                      key={city}
                      style={[styles.modalChip, isSelected && styles.modalChipSelected]}
                      onPress={() => setSelectedCity(city)}
                    >
                      <Text style={[styles.modalChipText, isSelected && styles.modalChipTextSelected]}>
                        {city}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Category Filter */}
              <Text style={styles.modalSectionTitle}>በማኑፋክቸሪንግ ዘርፍ ይለዩ</Text>
              <View style={styles.chipGrid}>
                {CATEGORIES.map(cat => {
                  const isSelected =
                    selectedCategory === cat.name ||
                    (!selectedCategory && cat.id === 0);
                  return (
                    <TouchableOpacity
                      key={cat.id}
                      style={[styles.modalChip, isSelected && styles.modalChipSelected]}
                      onPress={() =>
                        setSelectedCategory(cat.id === 0 ? '' : cat.name)
                      }
                    >
                      <Text style={[styles.modalChipText, isSelected && styles.modalChipTextSelected]}>
                        {cat.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.modalResetBtn}
                onPress={() => {
                  resetFilters();
                  setFilterModalVisible(false);
                }}
              >
                <Text style={styles.modalResetText}>አጽዳ</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalApplyBtn}
                onPress={() => {
                  fetchBusinesses();
                  setFilterModalVisible(false);
                }}
              >
                <Text style={styles.modalApplyText}>አጣራ ({businesses.length})</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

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
    backgroundColor: THEME.colors.background,
  },
  activeFiltersRow: {
    marginHorizontal: THEME.spacing.lg,
    marginBottom: 8,
  },
  filterPills: {
    gap: 8,
    alignItems: 'center',
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: THEME.colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.borderRadius.full,
  },
  activePillText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  openFilterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.borderRadius.full,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  openFilterBtnText: {
    fontSize: 12,
    color: THEME.colors.primary,
    fontWeight: '600',
  },
  resultsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.lg,
    marginVertical: 6,
  },
  resultsCount: {
    fontSize: 13,
    color: THEME.colors.textSecondary,
  },
  resultsBold: {
    fontWeight: '800',
    color: THEME.colors.primary,
  },
  resetText: {
    fontSize: 12,
    color: THEME.colors.accent,
    fontWeight: '700',
  },
  listContainer: {
    paddingHorizontal: THEME.spacing.lg,
    paddingTop: 8,
    paddingBottom: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 13,
    color: THEME.colors.textMuted,
    marginTop: 4,
    textAlign: 'center',
  },
  emptyBtn: {
    marginTop: 16,
    backgroundColor: THEME.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: THEME.borderRadius.md,
  },
  emptyBtnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    paddingBottom: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  modalContent: {
    padding: 18,
  },
  modalSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
    marginBottom: 10,
    marginTop: 8,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  modalChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  modalChipSelected: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  modalChipText: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    fontWeight: '500',
  },
  modalChipTextSelected: {
    color: '#ffffff',
    fontWeight: '700',
  },
  modalFooter: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    gap: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  modalResetBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
  },
  modalResetText: {
    color: THEME.colors.textSecondary,
    fontWeight: '700',
    fontSize: 14,
  },
  modalApplyBtn: {
    flex: 2,
    paddingVertical: 12,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: THEME.colors.accent,
    alignItems: 'center',
  },
  modalApplyText: {
    color: '#1e293b',
    fontWeight: '800',
    fontSize: 14,
  },
});

