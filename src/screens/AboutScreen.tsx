import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { Header } from '../components/Header';
import { BusinessCard } from '../components/BusinessCard';
import { BUSINESSES } from '../data/businesses';
import { StorageService } from '../services/storage';
import { Business } from '../types';
import { THEME } from '../constants/theme';

export const AboutScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [bookmarkedBusinesses, setBookmarkedBusinesses] = useState<Business[]>([]);
  
  // Feedback form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    const list = await StorageService.getBookmarks();
    setBookmarks(list);
    const items = BUSINESSES.filter(b => list.includes(b.id));
    setBookmarkedBusinesses(items);
  };

  const handleToggleBookmark = async (id: number) => {
    await StorageService.toggleBookmark(id);
    await loadBookmarks();
  };

  const handleSubmitInquiry = () => {
    if (!name.trim() || !phone.trim() || !message.trim()) {
      Alert.alert('ማስታወሻ', 'እባክዎ ስምዎን፣ ስልክዎንና መልዕክትዎን ያስገቡ።');
      return;
    }
    setSubmitted(true);
    Alert.alert('እናመሰግናለን!', 'ጥያቄዎ ደርሶናል፤ የባለሙያ ቡድናችን በቅርቡ ያነጋግርዎታል።');
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <View style={styles.container}>
      <Header title="የተቀመጡ ማምረቻዎች" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Platform Mission Card */}
        <View style={styles.card}>
          <View style={styles.logoRow}>
            <View style={styles.logoBadge}>
              <Ionicons name="bulb" size={24} color="#ffffff" />
            </View>
            <View>
              <Text style={styles.platformName}>eBizRec (Ethio-Suggestion)</Text>
              <Text style={styles.platformTagline}>የኢትዮጵያ ስራ ፈጠራና ማኑፋክቸሪንግ መሪ</Text>
            </View>
          </View>

          <Text style={styles.missionText}>
            eBizRec አነስተኛ ካፒታል ያላቸው ስራ ፈላጊዎችና ጀማሪ አምራቾች ከፍተኛ ትርፍ ሊያስገኙ የሚችሉ የማኑፋክቸሪንግ ስራዎችን እንዲጀምሩ የተዘጋጀ የአማርኛ ፕላትፎርም ነው። የተረጋገጡ ማሽኖችን፣ የቪዲዮ ማሳያዎችን እና የሊዝ ፋይናንስ መንገዶችን ያቀርባል።
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>12</Text>
              <Text style={styles.statLabel}>የተረጋገጡ ማምረቻዎች</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>4</Text>
              <Text style={styles.statLabel}>የአማርኛ መመሪያዎች</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>80%</Text>
              <Text style={styles.statLabel}>የሊዝ ፋይናንስ ድጋፍ</Text>
            </View>
          </View>
        </View>

        {/* Saved Bookmarks Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            የተቀመጡ ማምረቻዎች ({bookmarkedBusinesses.length})
          </Text>
        </View>

        {bookmarkedBusinesses.length > 0 ? (
          bookmarkedBusinesses.map(b => (
            <BusinessCard
              key={b.id}
              business={b}
              onPress={() => navigation.navigate('BusinessDetail', { businessId: b.id })}
              isBookmarked={true}
              onToggleBookmark={() => handleToggleBookmark(b.id)}
            />
          ))
        ) : (
          <View style={styles.emptyCard}>
            <Ionicons name="bookmark-outline" size={32} color={THEME.colors.textMuted} />
            <Text style={styles.emptyTitle}>እስካሁን ምንም የተቀመጠ ማምረቻ የለም</Text>
            <Text style={styles.emptySub}>
              በማውጫው ውስጥ የሚወዱትን የንግድ ስራ ምልክት በማድረግ እዚህ ማግኘት ይችላሉ።
            </Text>
          </View>
        )}

        {/* Contact & Support Form */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Ionicons name="chatbubbles-outline" size={20} color={THEME.colors.primary} />
            <Text style={styles.cardHeading}>ጥያቄ ወይም አስተያየት ካለዎት</Text>
          </View>

          <Text style={styles.formDesc}>
            ስለ ማሽን ግዢ፣ የቢዝነስ ፕላን ወይም የሊዝ ፋይናንስ ጥያቄ ካለዎት ይፃፉልን።
          </Text>

          <TextInput
            style={styles.input}
            placeholder="ሙሉ ስም"
            value={name}
            onChangeText={setName}
            placeholderTextColor="#94a3b8"
          />

          <TextInput
            style={styles.input}
            placeholder="ስልክ ቁጥር (ምሳሌ፡ 0911...)"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor="#94a3b8"
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="የጥያቄዎ ዝርዝር..."
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
            placeholderTextColor="#94a3b8"
          />

          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmitInquiry} activeOpacity={0.8}>
            <Text style={styles.submitBtnText}>መልዕክት ላክ</Text>
          </TouchableOpacity>
        </View>

        {/* Direct Emergency Contact */}
        <View style={styles.directContactRow}>
          <TouchableOpacity
            style={styles.directBtn}
            onPress={() => Linking.openURL('tel:+251911000000')}
          >
            <Ionicons name="call" size={16} color={THEME.colors.primary} />
            <Text style={styles.directBtnText}>የደንበኞች ድጋፍ፡ +251 911 000000</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  content: {
    padding: THEME.spacing.lg,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: THEME.spacing.lg,
    ...THEME.shadows.card,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  logoBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: THEME.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  platformName: {
    fontSize: 16,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  platformTagline: {
    fontSize: 12,
    color: THEME.colors.accent,
    fontWeight: '600',
  },
  missionText: {
    fontSize: 13,
    color: THEME.colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    borderRadius: THEME.borderRadius.md,
    padding: 12,
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  statBox: {
    alignItems: 'center',
  },
  statNum: {
    fontSize: 18,
    fontWeight: '800',
    color: THEME.colors.primary,
  },
  statLabel: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: THEME.colors.textPrimary,
  },
  emptyCard: {
    backgroundColor: '#ffffff',
    borderRadius: THEME.borderRadius.lg,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: THEME.spacing.lg,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 8,
  },
  emptySub: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  formDesc: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: THEME.colors.textPrimary,
    marginBottom: 10,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.borderRadius.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  submitBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
  directContactRow: {
    alignItems: 'center',
    marginTop: 4,
  },
  directBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 8,
  },
  directBtnText: {
    color: THEME.colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
});

