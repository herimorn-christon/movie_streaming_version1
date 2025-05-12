import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { X } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import { AdData } from '@/types/movie';

type AdOverlayProps = {
  adData: AdData | undefined;
  onComplete: () => void;
};

export default function AdOverlay({ adData, onComplete }: AdOverlayProps) {
  const [timeLeft, setTimeLeft] = useState(15); // Default 15 seconds for ads
  const [canSkip, setCanSkip] = useState(false);
  
  useEffect(() => {
    // Count down
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
      
      // Allow skipping after 5 seconds
      if (timeLeft === 5) {
        setCanSkip(true);
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timeLeft, onComplete]);
  
  if (!adData) {
    // If no ad data, complete immediately
    onComplete();
    return null;
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.adContainer}>
        <Image 
          source={{ uri: adData.imageUrl }} 
          style={styles.adImage} 
          resizeMode="contain"
        />
        
        <View style={styles.adContent}>
          <Text style={styles.adTitle}>{adData.title}</Text>
          <Text style={styles.adDescription}>{adData.description}</Text>
          
          {adData.ctaUrl && (
            <TouchableOpacity style={styles.adButton}>
              <Text style={styles.adButtonText}>Learn More</Text>
            </TouchableOpacity>
          )}
        </View>
        
        <View style={styles.adInfo}>
          <Text style={styles.adLabel}>Advertisement</Text>
          <Text style={styles.adTimer}>{timeLeft}s</Text>
        </View>
        
        {canSkip && (
          <TouchableOpacity 
            style={styles.skipButton}
            onPress={onComplete}
          >
            <X color={COLORS.textPrimary} size={16} />
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.black,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  adContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  adImage: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.cardBackground,
  },
  adContent: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  adTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  adDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  adButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  adButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.background,
  },
  adInfo: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  adLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: COLORS.textSecondary,
    marginRight: 8,
  },
  adTimer: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.textPrimary,
  },
  skipButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  skipText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.textPrimary,
    marginLeft: 4,
  },
});