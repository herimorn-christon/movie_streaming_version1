import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Search as SearchIcon, X } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import MovieCard from '@/components/common/MovieCard';
import { searchMovies } from '@/services/movieService';
import { Movie } from '@/types/movie';
import GenreChips from '@/components/search/GenreChips';

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);

  const handleSearch = async (text: string) => {
    setQuery(text);
    
    if (text.length > 2) {
      setSearching(true);
      try {
        const searchResults = await searchMovies(text, selectedGenre);
        setResults(searchResults);
      } catch (error) {
        console.error('Error searching movies:', error);
      } finally {
        setSearching(false);
      }
    } else if (text.length === 0) {
      setResults([]);
    }
  };

  const handleClearSearch = () => {
    setQuery('');
    setResults([]);
  };

  const handleGenreSelect = async (genre: string | null) => {
    setSelectedGenre(genre);
    if (query.length > 2) {
      setSearching(true);
      try {
        const searchResults = await searchMovies(query, genre);
        setResults(searchResults);
      } catch (error) {
        console.error('Error searching movies with genre:', error);
      } finally {
        setSearching(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
      </View>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <SearchIcon color={COLORS.textSecondary} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies, actors, genres..."
            placeholderTextColor={COLORS.textSecondary}
            value={query}
            onChangeText={handleSearch}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch}>
              <X color={COLORS.textSecondary} size={20} />
            </TouchableOpacity>
          )}
        </View>
        
        <GenreChips 
          selectedGenre={selectedGenre} 
          onSelectGenre={handleGenreSelect} 
        />
      </View>
      
      <View style={styles.resultsContainer}>
        {searching ? (
          <Text style={styles.statusText}>Searching...</Text>
        ) : results.length > 0 ? (
          <FlatList
            data={results}
            numColumns={2}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.cardContainer}>
                <MovieCard 
                  movie={item}
                  onPress={() => router.push(`/movie/${item.id}`)}
                />
              </View>
            )}
            contentContainerStyle={styles.resultsGrid}
          />
        ) : query.length > 2 ? (
          <Text style={styles.statusText}>No results found</Text>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 16,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    height: 40,
    marginLeft: 8,
    color: COLORS.textPrimary,
    fontFamily: 'Inter-Regular',
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  resultsGrid: {
    paddingBottom: 16,
  },
  cardContainer: {
    width: '50%',
    padding: 4,
  },
  statusText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 24,
  },
});