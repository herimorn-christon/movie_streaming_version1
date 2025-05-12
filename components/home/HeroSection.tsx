import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { PlayCircle } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '@/constants/Colors';
import { Movie } from '@/types/movie';
import GenreTag from '@/components/movie/GenreTag';

type HeroSectionProps = {
  movie: Movie;
  onPlay: () => void;
};

export default function HeroSection({ movie, onPlay }: HeroSectionProps) {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: movie.heroImage || movie.thumbnailUrl }}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['transparent', COLORS.background]}
          style={styles.gradient}
        />
        
        <View style={styles.content}>
          {movie.isFree && (
            <View style={styles.freeTag}>
              <Text style={styles.freeTagText}>FREE</Text>
            </View>
          )}
          
          <Text style={styles.title}>{movie.title}</Text>
          
          <View style={styles.metaContainer}>
            <Text style={styles.metaText}>{movie.releaseYear}</Text>
            <View style={styles.dot} />
            <Text style={styles.metaText}>{movie.duration}</Text>
          </View>
          
          <View style={styles.genresContainer}>
            {movie.genres.slice(0, 3).map((genre, index) => (
              <GenreTag key={index} name={genre} />
            ))}
          </View>
          
          <TouchableOpacity style={styles.playButton} onPress={onPlay}>
            <PlayCircle color={COLORS.background} size={20} />
            <Text style={styles.playButtonText}>Play</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 450,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 300,
  },
  content: {
    padding: 20,
    paddingBottom: 30,
  },
  freeTag: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  freeTagText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: COLORS.background,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: COLORS.textPrimary,
    marginBottom: 8,
    maxWidth: '80%',
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  metaText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.textSecondary,
    marginHorizontal: 8,
  },
  genresContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  playButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  playButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: COLORS.background,
    marginLeft: 8,
  },
});