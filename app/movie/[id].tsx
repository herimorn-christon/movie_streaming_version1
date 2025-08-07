import { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Platform, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Heart, Share2, Play, Star, Clock, Download } from 'lucide-react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { COLORS } from '@/constants/Colors';
import { MovieDetail } from '@/types/movie';
import { getMovieDetails } from '@/services/movieService';
import LoadingScreen from '@/components/common/LoadingScreen';
import { useAuth } from '@/context/AuthContext';
import GenreTag from '@/components/movie/GenreTag';
import RelatedMovies from '@/components/movie/RelatedMovies';
import AdOverlay from '@/components/movie/AdOverlay';

export default function MovieDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isAuthenticated, user } = useAuth();
  const videoRef = useRef<Video>(null);
  
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [videoError, setVideoError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const movieData = await getMovieDetails(parseInt(id as string));
        setMovie(movieData);
        
        if (isAuthenticated && movieData) {
          setIsInWatchlist(movieData.isInWatchlist || false);
        }
      } catch (error) {
        console.error('Error fetching movie details:', error);
        Alert.alert('Error', 'Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };
    
    fetchMovieDetails();
  }, [id, isAuthenticated]);
  
  const handlePlayback = async () => {
    if (!isAuthenticated) {
      Alert.alert(
        'Sign in Required',
        'Please sign in to watch this movie',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => router.push('/(auth)/signin') }
        ]
      );
      return;
    }
    
    if (!user?.subscription && !movie?.isFree) {
      Alert.alert(
        'Subscription Required',
        'This content requires a subscription. Would you like to subscribe now?',
        [
          { text: 'No Thanks', style: 'cancel' },
          { text: 'Subscribe', onPress: () => router.push('/subscription') }
        ]
      );
      return;
    }
    
    if (movie?.hasAds && !isPlaying) {
      setShowAd(true);
      return;
    }
    
    setIsPlaying(true);
    try {
      if (videoRef.current) {
        const status = await videoRef.current.getStatusAsync();
        if (status.isLoaded) {
          if (status.isPlaying) {
            await videoRef.current.pauseAsync();
          } else {
            await videoRef.current.playAsync();
          }
        } else {
          await videoRef.current.loadAsync(
            { uri: movie?.videoUrl },
            { shouldPlay: true },
            false
          );
        }
      }
    } catch (error) {
      console.error('Error playing video:', error);
      setVideoError('Failed to play video. Please try again.');
    }
  };
  
  const handleVideoError = (error: string) => {
    setVideoError(error);
    setIsPlaying(false);
  };
  
  const handleVideoStatus = (status: AVPlaybackStatus) => {
    if (!status.isLoaded) {
      // Video failed to load
      handleVideoError('Failed to load video');
    }
  };
  
  const handleAdComplete = () => {
    setShowAd(false);
    setIsPlaying(true);
    
    if (videoRef.current) {
      videoRef.current.playAsync();
    }
  };
  
  const toggleWatchlist = async () => {
    if (!isAuthenticated) {
      Alert.alert(
        'Sign in Required',
        'Please sign in to add to your watchlist',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => router.push('/(auth)/signin') }
        ]
      );
      return;
    }
    
    setIsInWatchlist(!isInWatchlist);
  };
  
  const handleShare = () => {
    Alert.alert('Share', 'Sharing functionality would be implemented here');
  };
  
  if (loading || !movie) {
    return <LoadingScreen />;
  }
  
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="light" />
      
      <View style={styles.videoContainer}>
        {isPlaying ? (
          <Video
            ref={videoRef}
            style={styles.video}
            source={{ uri: movie.videoUrl }}
            useNativeControls
            resizeMode={ResizeMode.CONTAIN}
            isLooping={false}
            onPlaybackStatusUpdate={handleVideoStatus}
            onError={() => handleVideoError('Error playing video')}
          />
        ) : (
          <Image 
            source={{ uri: movie.thumbnailUrl }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
        )}
        
        {!isPlaying && (
          <TouchableOpacity style={styles.playButton} onPress={handlePlayback}>
            <Play color={COLORS.background} size={32} />
          </TouchableOpacity>
        )}
        
        {!isPlaying && (
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft color={COLORS.textPrimary} size={24} />
          </TouchableOpacity>
        )}
        
        {showAd && (
          <AdOverlay 
            adData={movie.ads?.[currentAdIndex]} 
            onComplete={handleAdComplete} 
          />
        )}
        
        {videoError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{videoError}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={() => {
                setVideoError(null);
                handlePlayback();
              }}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      
      {!isPlaying && (
        <ScrollView style={styles.scrollView}>
          <View style={styles.detailsContainer}>
            <Text style={styles.title}>{movie.title}</Text>
            
            <View style={styles.metaRow}>
              <View style={styles.ratingContainer}>
                <Star color={COLORS.warning} size={16} fill={COLORS.warning} />
                <Text style={styles.rating}>{movie.rating}</Text>
              </View>
              <Text style={styles.year}>{movie.releaseYear}</Text>
              <Text style={styles.duration}>{movie.duration}</Text>
              {movie.isFree && (
                <View style={styles.freeTag}>
                  <Text style={styles.freeTagText}>FREE</Text>
                </View>
              )}
            </View>
            
            <View style={styles.genresContainer}>
              {movie.genres.map((genre, index) => (
                <GenreTag key={index} name={genre} />
              ))}
            </View>
            
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.actionButton} onPress={toggleWatchlist}>
                <Heart 
                  color={isInWatchlist ? COLORS.error : COLORS.textSecondary} 
                  size={20} 
                  fill={isInWatchlist ? COLORS.error : 'transparent'} 
                />
                <Text style={styles.actionText}>
                  {isInWatchlist ? 'Saved' : 'Save'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                <Share2 color={COLORS.textSecondary} size={20} />
                <Text style={styles.actionText}>Share</Text>
              </TouchableOpacity>
              
              {Platform.OS !== 'web' && (
                <TouchableOpacity style={styles.actionButton}>
                  <Download color={COLORS.textSecondary} size={20} />
                  <Text style={styles.actionText}>Download</Text>
                </TouchableOpacity>
              )}
            </View>
            
            <View style={styles.descriptionContainer}>
              <Text style={styles.sectionTitle}>Synopsis</Text>
              <Text style={styles.description}>{movie.description}</Text>
            </View>
            
            {movie.cast && movie.cast.length > 0 && (
              <View style={styles.castContainer}>
                <Text style={styles.sectionTitle}>Cast</Text>
                <Text style={styles.castText}>{movie.cast.join(', ')}</Text>
              </View>
            )}
            
            {movie.director && (
              <View style={styles.directorContainer}>
                <Text style={styles.sectionTitle}>Director</Text>
                <Text style={styles.directorText}>{movie.director}</Text>
              </View>
            )}
            
            {movie.relatedMovies && movie.relatedMovies.length > 0 && (
              <RelatedMovies 
                movies={movie.relatedMovies} 
                onMoviePress={(movieId) => router.push(`/movie/${movieId}`)}
              />
            )}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  videoContainer: {
    width: '100%',
    height: 220,
    backgroundColor: COLORS.black,
    position: 'relative',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  detailsContainer: {
    padding: 16,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  rating: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: COLORS.textPrimary,
    marginLeft: 4,
  },
  year: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginRight: 16,
  },
  duration: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  freeTag: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 16,
  },
  freeTagText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: COLORS.background,
  },
  genresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    marginBottom: 24,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.borderDark,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  descriptionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  castContainer: {
    marginBottom: 20,
  },
  castText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  directorContainer: {
    marginBottom: 20,
  },
  directorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  errorContainer: {
    position: 'absolute',
    top: '50%',
    left: 16,
    right: 16,
    transform: [{ translateY: -50 }],
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  errorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 4,
  },
  retryButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.background,
  },
});