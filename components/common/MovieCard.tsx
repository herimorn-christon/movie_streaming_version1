import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Star } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import { Movie } from '@/types/movie';

type MovieCardProps = {
  movie: Movie;
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
  showRating?: boolean;
};

export default function MovieCard({
  movie,
  onPress,
  size = 'medium',
  showRating = true,
}: MovieCardProps) {
  const cardSize = {
    small: {
      height: 150,
    },
    medium: {
      height: 180,
    },
    large: {
      height: 220,
    },
  };

  return (
    <TouchableOpacity
      style={[styles.container, { height: cardSize[size].height }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: movie.thumbnailUrl }}
        style={styles.image}
        resizeMode="cover"
      />
      
      <View style={styles.gradient} />
      
      {movie.isFree && (
        <View style={styles.freeTag}>
          <Text style={styles.freeTagText}>FREE</Text>
        </View>
      )}
      
      <View style={styles.contentContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {movie.title}
        </Text>
        
        {showRating && (
          <View style={styles.ratingContainer}>
            <Star color={COLORS.warning} size={12} fill={COLORS.warning} />
            <Text style={styles.rating}>{movie.rating}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.cardBackground,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(0,0,0,0.7)',
    backgroundGradient: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
  },
  contentContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
  },
  title: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  freeTag: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.success,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  freeTagText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: COLORS.background,
  },
});