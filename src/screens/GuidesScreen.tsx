import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Header } from '../components/Header';
import { GuideCard } from '../components/GuideCard';
import { GUIDES } from '../data/guides';

export const GuidesScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Header title="የስራ ፈጠራ መመሪያዎች" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={styles.listHeader}>የመመሪያዎች ዝርዝር</Text>

        {/* 4 Core Guides - Title Only */}
        {GUIDES.map(guide => (
          <GuideCard
            key={guide.id}
            guide={guide}
            onPress={() => navigation.navigate('GuideDetail', { guideId: guide.id })}
          />
        ))}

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
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 32,
  },
  listHeader: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 4,
    marginBottom: 14,
  },
});
