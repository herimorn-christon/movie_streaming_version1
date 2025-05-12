import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import { COLORS } from '@/constants/Colors';
import { Movie } from '@/types/movie';
import MovieCard from '@/components/common/MovieCard';

type CategorySectionProps = {
  title: string;
  movies: Movie[];
  onMoviePress: (id: number) => void;
};

const CARD_WIDTH = Dimensions.get('window').width * 0.36;

export default function CategorySection({ 
  title, 
  movies, 
  onMoviePress 
}: CategorySectionProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.movieCardContainer}>
            <MovieCard 
              movie={item}
              onPress={() => onMoviePress(item.id)}
              size="medium"
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: COLORS.textPrimary,
    marginLeft: 16,
    marginBottom: 12,
  },
  listContent: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  movieCardContainer: {
    width: CARD_WIDTH,
    marginRight: 8,
  },
});