import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS } from '@/constants/Colors';

type GenreChipsProps = {
  selectedGenre: string | null;
  onSelectGenre: (genre: string | null) => void;
};

// Common movie genres
const GENRES = [
  'All',
  'Action',
  'Comedy',
  'Drama',
  'Romance',
  'Thriller',
  'Horror',
  'Documentary',
  'Animation',
  'Sci-Fi',
  'Fantasy',
];

export default function GenreChips({ selectedGenre, onSelectGenre }: GenreChipsProps) {
  const handleSelect = (genre: string) => {
    if (genre === 'All') {
      onSelectGenre(null);
    } else {
      onSelectGenre(genre);
    }
  };
  
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {GENRES.map((genre) => {
        const isSelected = 
          genre === 'All' ? !selectedGenre : genre === selectedGenre;
          
        return (
          <TouchableOpacity
            key={genre}
            style={[
              styles.chip,
              isSelected && styles.selectedChip
            ]}
            onPress={() => handleSelect(genre)}
          >
            <Text
              style={[
                styles.chipText,
                isSelected && styles.selectedChipText
              ]}
            >
              {genre}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: COLORS.cardBackground,
    marginRight: 8,
  },
  selectedChip: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  selectedChipText: {
    color: COLORS.background,
  },
});