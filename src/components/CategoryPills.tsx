import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { CATEGORIES } from '../data/categories';
import { THEME } from '../constants/theme';

interface CategoryPillsProps {
  selectedCategory: string;
  onSelectCategory: (categoryName: string) => void;
}

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {CATEGORIES.map(category => {
          const isSelected =
            selectedCategory === category.name ||
            (selectedCategory === '' && category.id === 0);

          return (
            <TouchableOpacity
              key={category.id}
              style={[styles.pill, isSelected && styles.pillSelected]}
              onPress={() => onSelectCategory(category.name)}
              activeOpacity={0.7}
            >
              <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: THEME.spacing.sm,
  },
  container: {
    paddingHorizontal: THEME.spacing.lg,
    gap: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: THEME.borderRadius.full,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  pillSelected: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '500',
    color: THEME.colors.textSecondary,
  },
  pillTextSelected: {
    color: THEME.colors.textWhite,
    fontWeight: '700',
  },
});

