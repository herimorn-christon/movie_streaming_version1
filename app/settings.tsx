import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Bell, Globe, Shield, Monitor, Download, Trash2, HelpCircle } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';

type VideoQuality = 'auto' | '1080p' | '720p' | '480p';
type DownloadQuality = 'high' | 'medium' | 'low';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  
  const [autoplay, setAutoplay] = useState(true);
  const [mobileData, setMobileData] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [videoQuality, setVideoQuality] = useState<VideoQuality>('auto');
  const [downloadQuality, setDownloadQuality] = useState<DownloadQuality>('high');
  const [language, setLanguage] = useState('English');
  
  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to permanently delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // In a real app, this would call an API to delete the account
            signOut();
            router.replace('/(auth)/signin');
          },
        },
      ]
    );
  };
  
  const handleLanguageChange = () => {
    Alert.alert(
      'Select Language',
      'Choose your preferred language',
      [
        { text: 'English', onPress: () => setLanguage('English') },
        { text: 'Swahili', onPress: () => setLanguage('Swahili') },
        { text: 'French', onPress: () => setLanguage('French') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };
  
  const handleVideoQuality = () => {
    Alert.alert(
      'Video Playback Quality',
      'Choose your preferred quality',
      [
        { text: 'Auto', onPress: () => setVideoQuality('auto') },
        { text: '1080p', onPress: () => setVideoQuality('1080p') },
        { text: '720p', onPress: () => setVideoQuality('720p') },
        { text: '480p', onPress: () => setVideoQuality('480p') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };
  
  const handleDownloadQuality = () => {
    Alert.alert(
      'Download Quality',
      'Choose quality for downloaded content',
      [
        { text: 'High', onPress: () => setDownloadQuality('high') },
        { text: 'Medium', onPress: () => setDownloadQuality('medium') },
        { text: 'Low', onPress: () => setDownloadQuality('low') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };
  
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft color={COLORS.textPrimary} size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Video Playback</Text>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={handleVideoQuality}
          >
            <View style={styles.settingLeft}>
              <Monitor color={COLORS.textSecondary} size={20} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Video Quality</Text>
                <Text style={styles.settingValue}>{videoQuality}</Text>
              </View>
            </View>
          </TouchableOpacity>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Monitor color={COLORS.textSecondary} size={20} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Autoplay Next Episode</Text>
                <Text style={styles.settingDescription}>
                  Automatically play the next episode
                </Text>
              </View>
            </View>
            <Switch
              value={autoplay}
              onValueChange={setAutoplay}
              trackColor={{ false: COLORS.borderDark, true: COLORS.primary }}
              thumbColor={COLORS.background}
            />
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Downloads</Text>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={handleDownloadQuality}
          >
            <View style={styles.settingLeft}>
              <Download color={COLORS.textSecondary} size={20} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Download Quality</Text>
                <Text style={styles.settingValue}>{downloadQuality}</Text>
              </View>
            </View>
          </TouchableOpacity>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Download color={COLORS.textSecondary} size={20} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Mobile Data Usage</Text>
                <Text style={styles.settingDescription}>
                  Allow downloads using mobile data
                </Text>
              </View>
            </View>
            <Switch
              value={mobileData}
              onValueChange={setMobileData}
              trackColor={{ false: COLORS.borderDark, true: COLORS.primary }}
              thumbColor={COLORS.background}
            />
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={handleLanguageChange}
          >
            <View style={styles.settingLeft}>
              <Globe color={COLORS.textSecondary} size={20} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Language</Text>
                <Text style={styles.settingValue}>{language}</Text>
              </View>
            </View>
          </TouchableOpacity>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Bell color={COLORS.textSecondary} size={20} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Push Notifications</Text>
                <Text style={styles.settingDescription}>
                  Receive updates and recommendations
                </Text>
              </View>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: COLORS.borderDark, true: COLORS.primary }}
              thumbColor={COLORS.background}
            />
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => router.push('/change-password')}
          >
            <View style={styles.settingLeft}>
              <Shield color={COLORS.textSecondary} size={20} />
              <Text style={styles.settingTitle}>Change Password</Text>
            </View>
          </TouchableOpacity>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => router.push('/help-center')}
          >
            <View style={styles.settingLeft}>
              <HelpCircle color={COLORS.textSecondary} size={20} />
              <Text style={styles.settingTitle}>Help Center</Text>
            </View>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={styles.deleteAccount}
          onPress={handleDeleteAccount}
        >
          <Trash2 color={COLORS.error} size={20} />
          <Text style={styles.deleteAccountText}>Delete Account</Text>
        </TouchableOpacity>
        
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderDark,
  },
  backButton: {
    padding: 4,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    color: COLORS.textPrimary,
    marginLeft: 12,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingInfo: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.textPrimary,
    marginLeft: 12,
  },
  settingDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  settingValue: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  deleteAccount: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginTop: 24,
    marginBottom: 8,
  },
  deleteAccountText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.error,
    marginLeft: 8,
  },
  versionContainer: {
    alignItems: 'center',
    padding: 16,
  },
  versionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});