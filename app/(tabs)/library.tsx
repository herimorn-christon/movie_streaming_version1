import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Clock, Heart, Upload, Plus } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import MovieCard from '@/components/common/MovieCard';
import { getUserLibrary, getUserUploads } from '@/services/userService';
import { Movie } from '@/types/movie';
import TabSelector from '@/components/common/TabSelector';

type LibraryTab = 'watchlist' | 'history' | 'uploads';

export default function LibraryScreen() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<LibraryTab>('watchlist');
  const [content, setContent] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  
  const isUploader = user?.role === 'uploader' || user?.role === 'admin';
  
  const tabs = [
    { id: 'watchlist', label: 'Watchlist', icon: Heart },
    { id: 'history', label: 'History', icon: Clock },
    ...(isUploader ? [{ id: 'uploads', label: 'My Uploads', icon: Upload }] : []),
  ];
  
  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }
    
    const fetchLibraryContent = async () => {
      setLoading(true);
      try {
        let data: Movie[] = [];
        
        if (activeTab === 'uploads' && isUploader) {
          data = await getUserUploads();
        } else {
          data = await getUserLibrary(activeTab);
        }
        
        setContent(data);
      } catch (error) {
        console.error('Error fetching library content:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchLibraryContent();
  }, [activeTab, isAuthenticated, isUploader]);
  
  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.authContainer}>
          <Text style={styles.authTitle}>Sign in to view your Library</Text>
          <TouchableOpacity 
            style={styles.authButton}
            onPress={() => router.push('/(auth)/signin')}
          >
            <Text style={styles.authButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  
  const handleTabChange = (tab: string) => {
    setActiveTab(tab as LibraryTab);
  };
  
  const handleUploadPress = () => {
    if (isUploader) {
      router.push('/upload');
    } else {
      Alert.alert(
        'Uploader Access Required',
        'You need uploader privileges to add content. Would you like to apply for uploader status?',
        [
          { text: 'No Thanks', style: 'cancel' },
          { text: 'Apply Now', onPress: () => router.push('/apply-uploader') }
        ]
      );
    }
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Library</Text>
        {isUploader && (
          <TouchableOpacity 
            style={styles.uploadButton}
            onPress={handleUploadPress}
          >
            <Plus color={COLORS.background} size={20} />
          </TouchableOpacity>
        )}
      </View>
      
      <TabSelector
        tabs={tabs}
        activeTab={activeTab}
        onChangeTab={handleTabChange}
      />
      
      <View style={styles.contentContainer}>
        {loading ? (
          <Text style={styles.statusText}>Loading...</Text>
        ) : content.length > 0 ? (
          <FlatList
            data={content}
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
            contentContainerStyle={styles.contentGrid}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              {activeTab === 'watchlist' 
                ? 'Your watchlist is empty' 
                : activeTab === 'history' 
                  ? 'No watch history yet' 
                  : 'No uploads yet'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'watchlist' 
                ? 'Save movies to watch later by tapping the heart icon on any movie' 
                : activeTab === 'history' 
                  ? 'Movies you watch will appear here' 
                  : 'Start uploading your content to share with the world'}
            </Text>
            {activeTab === 'uploads' && isUploader && (
              <TouchableOpacity 
                style={styles.emptyButton}
                onPress={handleUploadPress}
              >
                <Text style={styles.emptyButtonText}>Upload Movie</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: COLORS.textPrimary,
  },
  uploadButton: {
    backgroundColor: COLORS.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 12,
  },
  contentGrid: {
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.background,
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  authTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    color: COLORS.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  authButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  authButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.background,
  },
});