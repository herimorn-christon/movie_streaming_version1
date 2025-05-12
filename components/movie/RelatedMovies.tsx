import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '@/constants/Colors';
import { Movie } from '@/types/movie';
import MovieCard from '@/components/common/MovieCard';

type RelatedMoviesProps = {
  movies: Movie[];
  onMoviePress: (id: number) => void;
};

export default function RelatedMovies({ movies, onMoviePress }: RelatedMoviesProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Similar Movies</Text>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {movies.map((movie) => (
          <View key={movie.id} style={styles.cardContainer}>
            <MovieCard
              movie={movie}
              onPress={() => onMoviePress(movie.id)}
              size="small"
              showRating={false}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  scrollContent: {
    paddingRight: 16,
  },
  cardContainer: {
    width: 120,
    marginRight: 8,
  },
});