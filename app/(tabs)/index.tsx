import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Play, Star } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import MovieCard from '@/components/common/MovieCard';
import { getHomeContent } from '@/services/movieService';
import { HomeContentType } from '@/types/movie';
import LoadingScreen from '@/components/common/LoadingScreen';

export default function HomeScreen() {
  const router = useRouter();
  const [content, setContent] = useState<HomeContentType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load content for home screen
    const fetchContent = async () => {
      try {
        setLoading(true);
        const data = await getHomeContent();
        setContent(data);
      } catch (error) {
        console.error('Error fetching home content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {content?.featuredMovie && (
          <HeroSection 
            movie={content.featuredMovie} 
            onPlay={() => router.push(`/movie/${content.featuredMovie.id}`)}
          />
        )}
        
        <View style={styles.contentContainer}>
          {content?.trending && (
            <CategorySection
              title="Trending Now"
              movies={content.trending}
              onMoviePress={(id) => router.push(`/movie/${id}`)}
            />
          )}
          
          {content?.tanzanian && (
            <CategorySection
              title="Tanzanian Cinema"
              movies={content.tanzanian}
              onMoviePress={(id) => router.push(`/movie/${id}`)}
            />
          )}
          
          {content?.african && (
            <CategorySection
              title="African Spotlight"
              movies={content.african}
              onMoviePress={(id) => router.push(`/movie/${id}`)}
            />
          )}
          
          {content?.european && (
            <CategorySection
              title="European Selection"
              movies={content.european}
              onMoviePress={(id) => router.push(`/movie/${id}`)}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 24,
  },
});