import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKMARKS_KEY = '@ebizrec_bookmarks';
const OFFLINE_GUIDES_KEY = '@ebizrec_offline_guides';

export const StorageService = {
  // Bookmarks
  getBookmarks: async (): Promise<number[]> => {
    try {
      const data = await AsyncStorage.getItem(BOOKMARKS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading bookmarks', e);
      return [];
    }
  },

  toggleBookmark: async (businessId: number): Promise<boolean> => {
    try {
      const current = await StorageService.getBookmarks();
      const exists = current.includes(businessId);
      let updated: number[];
      if (exists) {
        updated = current.filter(id => id !== businessId);
      } else {
        updated = [...current, businessId];
      }
      await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
      return !exists;
    } catch (e) {
      console.error('Error toggling bookmark', e);
      return false;
    }
  },

  isBookmarked: async (businessId: number): Promise<boolean> => {
    const list = await StorageService.getBookmarks();
    return list.includes(businessId);
  },

  // Offline Guides Read Cache
  saveGuideProgress: async (guideId: string, completed: boolean): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem(OFFLINE_GUIDES_KEY);
      const progress = data ? JSON.parse(data) : {};
      progress[guideId] = { completed, timestamp: Date.now() };
      await AsyncStorage.setItem(OFFLINE_GUIDES_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Error saving guide progress', e);
    }
  },

  getGuideProgress: async (): Promise<Record<string, { completed: boolean; timestamp: number }>> => {
    try {
      const data = await AsyncStorage.getItem(OFFLINE_GUIDES_KEY);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      console.error('Error reading guide progress', e);
      return {};
    }
  }
};

