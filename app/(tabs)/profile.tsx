import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LogOut, CreditCard, Settings, ChevronRight, Bell, HelpCircle, UserCog } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import SubscriptionBadge from '@/components/profile/SubscriptionBadge';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut, isAuthenticated } = useAuth();
  
  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', onPress: () => signOut() }
      ]
    );
  };
  
  const handleAdminDashboard = () => {
    if (user?.role === 'admin') {
      router.push('/admin-dashboard');
    }
  };
  
  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.authContainer}>
          <Text style={styles.authTitle}>Sign in to access your profile</Text>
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
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity onPress={() => router.push('/settings')}>
            <Settings color={COLORS.textPrimary} size={24} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.profileSection}>
          <ProfileAvatar size={80} uri={user?.profileImage} />
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.name || 'User'}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            {user?.subscription && (
              <SubscriptionBadge type={user.subscription.type} />
            )}
          </View>
        </View>
        
        {user?.role === 'admin' && (
          <TouchableOpacity 
            style={styles.adminButton} 
            onPress={handleAdminDashboard}
          >
            <Text style={styles.adminButtonText}>Admin Dashboard</Text>
          </TouchableOpacity>
        )}
        
        <View style={styles.subscriptionCard}>
          <View style={styles.subscriptionHeader}>
            <Text style={styles.subscriptionTitle}>
              {user?.subscription 
                ? `${user.subscription.type.charAt(0).toUpperCase() + user.subscription.type.slice(1)} Plan` 
                : 'No Active Subscription'}
            </Text>
            {user?.subscription && (
              <Text style={styles.subscriptionDate}>
                Renews on {new Date(user.subscription.expiryDate).toLocaleDateString()}
              </Text>
            )}
          </View>
          <TouchableOpacity 
            style={styles.subscriptionButton}
            onPress={() => router.push('/subscription')}
          >
            <Text style={styles.subscriptionButtonText}>
              {user?.subscription ? 'Manage Subscription' : 'Subscribe Now'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => router.push('/payment-methods')}
          >
            <CreditCard color={COLORS.textSecondary} size={20} />
            <Text style={styles.menuItemText}>Payment Methods</Text>
            <ChevronRight color={COLORS.textSecondary} size={20} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => router.push('/notification-settings')}
          >
            <Bell color={COLORS.textSecondary} size={20} />
            <Text style={styles.menuItemText}>Notification Settings</Text>
            <ChevronRight color={COLORS.textSecondary} size={20} />
          </TouchableOpacity>
          
          {(user?.role === 'viewer') && (
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => router.push('/apply-uploader')}
            >
              <UserCog color={COLORS.textSecondary} size={20} />
              <Text style={styles.menuItemText}>Apply for Uploader</Text>
              <ChevronRight color={COLORS.textSecondary} size={20} />
            </TouchableOpacity>
          )}
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => router.push('/help-center')}
          >
            <HelpCircle color={COLORS.textSecondary} size={20} />
            <Text style={styles.menuItemText}>Help Center</Text>
            <ChevronRight color={COLORS.textSecondary} size={20} />
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={styles.signOutButton}
          onPress={handleSignOut}
        >
          <LogOut color={COLORS.error} size={20} />
          <Text style={styles.signOutText}>Sign Out</Text>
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
  scrollView: {
    flex: 1,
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
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  profileInfo: {
    marginLeft: 16,
  },
  userName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: COLORS.textPrimary,
  },
  userEmail: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  adminButton: {
    backgroundColor: COLORS.warning,
    marginHorizontal: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  adminButtonText: {
    fontFamily: 'Inter-SemiBold',
    color: COLORS.darkText,
    fontSize: 14,
  },
  subscriptionCard: {
    margin: 16,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
  },
  subscriptionHeader: {
    marginBottom: 16,
  },
  subscriptionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  subscriptionDate: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  subscriptionButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  subscriptionButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.background,
  },
  section: {
    marginTop: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: COLORS.textPrimary,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuItemText: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: COLORS.textPrimary,
    marginLeft: 12,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 16,
  },
  signOutText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.error,
    marginLeft: 12,
  },
  versionContainer: {
    alignItems: 'center',
    padding: 16,
    marginTop: 12,
  },
  versionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: COLORS.textSecondary,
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