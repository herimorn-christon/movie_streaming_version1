import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Upload, AlertCircle } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';

type ApplicationStatus = 'draft' | 'submitted' | 'pending' | 'approved' | 'rejected';

export default function ApplyUploaderScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [status, setStatus] = useState<ApplicationStatus>('draft');
  const [formData, setFormData] = useState({
    experience: '',
    contentType: '',
    portfolio: '',
    motivation: '',
  });
  
  const handleSubmit = async () => {
    // Validate form
    if (!formData.experience || !formData.contentType || !formData.motivation) {
      alert('Please fill in all required fields');
      return;
    }
    
    try {
      setStatus('submitted');
      // In a real app, this would make an API call to submit the application
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('pending');
      router.push('/(tabs)/profile');
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('Failed to submit application. Please try again.');
    }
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
        <Text style={styles.title}>Become an Uploader</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.infoCard}>
          <Upload color={COLORS.primary} size={24} />
          <Text style={styles.infoTitle}>Share Your Content</Text>
          <Text style={styles.infoText}>
            Join our community of content creators and share your films with audiences worldwide.
          </Text>
        </View>
        
        <View style={styles.benefitsSection}>
          <Text style={styles.sectionTitle}>Benefits</Text>
          <View style={styles.benefitsList}>
            <Text style={styles.benefitItem}>• Revenue share from your content</Text>
            <Text style={styles.benefitItem}>• Professional creator tools</Text>
            <Text style={styles.benefitItem}>• Analytics and insights</Text>
            <Text style={styles.benefitItem}>• Priority support</Text>
          </View>
        </View>
        
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Application Form</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Content Creation Experience*</Text>
            <TextInput
              style={styles.input}
              placeholder="Tell us about your experience..."
              placeholderTextColor={COLORS.textSecondary}
              multiline
              numberOfLines={3}
              value={formData.experience}
              onChangeText={(text) => setFormData(prev => ({ ...prev, experience: text }))}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Type of Content*</Text>
            <TextInput
              style={styles.input}
              placeholder="What type of content will you share?"
              placeholderTextColor={COLORS.textSecondary}
              value={formData.contentType}
              onChangeText={(text) => setFormData(prev => ({ ...prev, contentType: text }))}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Portfolio/Previous Work (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Links to your work..."
              placeholderTextColor={COLORS.textSecondary}
              value={formData.portfolio}
              onChangeText={(text) => setFormData(prev => ({ ...prev, portfolio: text }))}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Why do you want to join?*</Text>
            <TextInput
              style={styles.input}
              placeholder="Share your motivation..."
              placeholderTextColor={COLORS.textSecondary}
              multiline
              numberOfLines={4}
              value={formData.motivation}
              onChangeText={(text) => setFormData(prev => ({ ...prev, motivation: text }))}
            />
          </View>
        </View>
        
        <View style={styles.noteContainer}>
          <AlertCircle color={COLORS.textSecondary} size={16} />
          <Text style={styles.noteText}>
            Applications are typically reviewed within 3-5 business days.
          </Text>
        </View>
        
        <TouchableOpacity 
          style={[
            styles.submitButton,
            status !== 'draft' && styles.disabledButton
          ]}
          onPress={handleSubmit}
          disabled={status !== 'draft'}
        >
          <Text style={styles.submitButtonText}>
            {status === 'draft' ? 'Submit Application' : 'Application Submitted'}
          </Text>
        </TouchableOpacity>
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
    padding: 16,
  },
  infoCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  infoTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: COLORS.textPrimary,
    marginTop: 12,
    marginBottom: 8,
  },
  infoText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  benefitsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  benefitsList: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
  },
  benefitItem: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  formSection: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 8,
    padding: 12,
    color: COLORS.textPrimary,
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    minHeight: 40,
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 8,
    padding: 12,
    marginBottom: 24,
  },
  noteText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  disabledButton: {
    opacity: 0.7,
  },
  submitButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: COLORS.background,
  },
});