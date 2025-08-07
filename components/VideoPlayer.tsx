import { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Dimensions } from 'react-native';
import { Video, ResizeMode, VideoFullscreenUpdate } from 'expo-av';
import { StatusBar } from 'expo-status-bar';
import Slider from '@react-native-community/slider';
import {
  Play,
  Pause,
  Settings,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  SkipBack,
  SkipForward,
  Subtitles,
} from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';

type VideoPlayerProps = {
  uri: string;
  title?: string;
  autoplay?: boolean;
  onClose?: () => void;
  onProgress?: (progress: number) => void;
  startAt?: number;
};

const SEEK_INTERVAL = 10; // seconds

export default function VideoPlayer({
  uri,
  title,
  autoplay = false,
  onClose,
  onProgress,
  startAt = 0,
}: VideoPlayerProps) {
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState({
    isPlaying: autoplay,
    duration: 0,
    positionMillis: 0,
    isBuffering: false,
    volume: 1.0,
    isMuted: false,
    isFullscreen: false,
    playbackSpeed: 1.0,
    showControls: true,
    showSettings: false,
    showSubtitles: false,
  });

  const [availableQualities] = useState(['Auto', '1080p', '720p', '480p']);
  const [selectedQuality, setSelectedQuality] = useState('Auto');
  const [availableSpeeds] = useState([0.5, 0.75, 1.0, 1.25, 1.5, 2.0]);

  useEffect(() => {
    if (startAt > 0 && videoRef.current) {
      videoRef.current.setPositionAsync(startAt * 1000);
    }
  }, [startAt]);

  const togglePlay = async () => {
    if (videoRef.current) {
      if (status.isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setStatus(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
    }
  };

  const handleSeek = async (value: number) => {
    if (videoRef.current) {
      await videoRef.current.setPositionAsync(value * 1000);
      setStatus(prev => ({ ...prev, positionMillis: value * 1000 }));
    }
  };

  const handleSkip = async (direction: 'forward' | 'backward') => {
    if (videoRef.current) {
      const newPosition = status.positionMillis + 
        (direction === 'forward' ? SEEK_INTERVAL : -SEEK_INTERVAL) * 1000;
      await videoRef.current.setPositionAsync(newPosition);
    }
  };

  const toggleMute = async () => {
    if (videoRef.current) {
      await videoRef.current.setIsMutedAsync(!status.isMuted);
      setStatus(prev => ({ ...prev, isMuted: !prev.isMuted }));
    }
  };

  const handleFullscreenUpdate = ({ fullscreenUpdate }: { fullscreenUpdate: VideoFullscreenUpdate }) => {
    setStatus(prev => ({
      ...prev,
      isFullscreen: fullscreenUpdate === VideoFullscreenUpdate.PLAYER_DID_PRESENT,
    }));
  };

  const toggleFullscreen = async () => {
    if (videoRef.current) {
      if (status.isFullscreen) {
        await videoRef.current.dismissFullscreenPlayer();
      } else {
        await videoRef.current.presentFullscreenPlayer();
      }
    }
  };

  const setPlaybackSpeed = async (speed: number) => {
    if (videoRef.current) {
      await videoRef.current.setRateAsync(speed, true);
      setStatus(prev => ({ ...prev, playbackSpeed: speed }));
    }
  };

  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      <Video
        ref={videoRef}
        style={styles.video}
        source={{ uri }}
        resizeMode={ResizeMode.CONTAIN}
        isLooping={false}
        onPlaybackStatusUpdate={status => {
          if (status.isLoaded) {
            setStatus(prev => ({
              ...prev,
              duration: status.durationMillis || 0,
              positionMillis: status.positionMillis,
              isBuffering: status.isBuffering,
            }));
            if (onProgress) {
              onProgress(status.positionMillis / 1000);
            }
          }
        }}
        onFullscreenUpdate={handleFullscreenUpdate}
      />

      {status.showControls && (
        <View style={styles.controls}>
          <View style={styles.topControls}>
            {title && <Text style={styles.title}>{title}</Text>}
            {onClose && (
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.centerControls}>
            <TouchableOpacity onPress={() => handleSkip('backward')}>
              <SkipBack color={COLORS.textPrimary} size={32} />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={togglePlay} style={styles.playButton}>
              {status.isPlaying ? (
                <Pause color={COLORS.textPrimary} size={40} />
              ) : (
                <Play color={COLORS.textPrimary} size={40} />
              )}
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => handleSkip('forward')}>
              <SkipForward color={COLORS.textPrimary} size={32} />
            </TouchableOpacity>
          </View>

          <View style={styles.bottomControls}>
            <View style={styles.progressContainer}>
              <Text style={styles.timeText}>
                {formatTime(status.positionMillis)}
              </Text>
              
              <Slider
                style={styles.progressBar}
                minimumValue={0}
                maximumValue={status.duration / 1000}
                value={status.positionMillis / 1000}
                onValueChange={handleSeek}
                minimumTrackTintColor={COLORS.primary}
                maximumTrackTintColor={COLORS.borderDark}
                thumbTintColor={COLORS.primary}
              />
              
              <Text style={styles.timeText}>
                {formatTime(status.duration)}
              </Text>
            </View>

            <View style={styles.bottomButtons}>
              <TouchableOpacity onPress={toggleMute}>
                {status.isMuted ? (
                  <VolumeX color={COLORS.textPrimary} size={24} />
                ) : (
                  <Volume2 color={COLORS.textPrimary} size={24} />
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => setStatus(prev => ({ ...prev, showSubtitles: !prev.showSubtitles }))}
              >
                <Subtitles color={COLORS.textPrimary} size={24} />
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => setStatus(prev => ({ ...prev, showSettings: !prev.showSettings }))}
              >
                <Settings color={COLORS.textPrimary} size={24} />
              </TouchableOpacity>

              <TouchableOpacity onPress={toggleFullscreen}>
                {status.isFullscreen ? (
                  <Minimize color={COLORS.textPrimary} size={24} />
                ) : (
                  <Maximize color={COLORS.textPrimary} size={24} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {status.showSettings && (
        <View style={styles.settingsMenu}>
          <Text style={styles.settingsTitle}>Settings</Text>
          
          <View style={styles.settingsSection}>
            <Text style={styles.settingsLabel}>Quality</Text>
            {availableQualities.map(quality => (
              <TouchableOpacity
                key={quality}
                style={[
                  styles.settingsOption,
                  quality === selectedQuality && styles.selectedOption,
                ]}
                onPress={() => setSelectedQuality(quality)}
              >
                <Text style={[
                  styles.settingsOptionText,
                  quality === selectedQuality && styles.selectedOptionText,
                ]}>
                  {quality}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.settingsSection}>
            <Text style={styles.settingsLabel}>Playback Speed</Text>
            {availableSpeeds.map(speed => (
              <TouchableOpacity
                key={speed}
                style={[
                  styles.settingsOption,
                  speed === status.playbackSpeed && styles.selectedOption,
                ]}
                onPress={() => setPlaybackSpeed(speed)}
              >
                <Text style={[
                  styles.settingsOptionText,
                  speed === status.playbackSpeed && styles.selectedOptionText,
                ]}>
                  {speed}x
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  video: {
    flex: 1,
  },
  controls: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'space-between',
    padding: 16,
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    color: COLORS.textPrimary,
    fontSize: 24,
    lineHeight: 24,
  },
  centerControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomControls: {
    gap: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBar: {
    flex: 1,
    height: 40,
  },
  timeText: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingsMenu: {
    position: 'absolute',
    right: 16,
    bottom: 70,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    borderRadius: 8,
    padding: 16,
    width: 200,
  },
  settingsTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
  },
  settingsSection: {
    marginBottom: 16,
  },
  settingsLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    marginBottom: 8,
  },
  settingsOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  selectedOption: {
    backgroundColor: COLORS.primary,
  },
  settingsOptionText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  selectedOptionText: {
    color: COLORS.background,
    fontFamily: 'Inter-Medium',
  },
});