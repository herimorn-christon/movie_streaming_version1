import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ChevronDown, ChevronUp, MessageCircle, Mail } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import LiveChat from '@/components/help/LiveChat';
import EmailSupport from '@/components/help/EmailSupport';

type FAQItem = {
  question: string;
  answer: string;
};

type SupportType = 'chat' | 'email' | null;

const faqs: FAQItem[] = [
  {
    question: 'How do I cancel my subscription?',
    answer: 'You can cancel your subscription at any time from your profile settings. Go to Profile > Subscription > Manage Subscription. Your access will continue until the end of your current billing period.',
  },
  {
    question: 'Can I download movies for offline viewing?',
    answer: 'Yes! If you have a monthly subscription, you can download movies to watch offline. Look for the download icon on the movie details page. Downloads are available for 30 days.',
  },
  {
    question: 'How do I change my payment method?',
    answer: 'To update your payment method, go to Profile > Payment Methods. You can add a new payment method or set an existing one as default.',
  },
  {
    question: 'What video quality is available?',
    answer: 'We offer streaming in up to 4K Ultra HD quality for monthly subscribers. Weekly subscribers can stream in HD quality. The actual quality will depend on your internet connection.',
  },
  {
    question: 'How many devices can I watch on?',
    answer: 'You can watch on up to 3 devices simultaneously with a monthly subscription, or 1 device with a weekly subscription.',
  },
];

export default function HelpCenterScreen() {
  const router = useRouter();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [activeSupportType, setActiveSupportType] = useState<SupportType>(null);
  
  const toggleExpanded = (index: number) => {
    setExpandedIndex(current => current === index ? null : index);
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
        <Text style={styles.title}>Help Center</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.supportSection}>
          <Text style={styles.sectionTitle}>Need Help?</Text>
          <Text style={styles.sectionDescription}>
            Get quick answers to common questions or contact our support team.
          </Text>
          
          <View style={styles.supportOptions}>
            <TouchableOpacity 
              style={styles.supportCard}
              onPress={() => setActiveSupportType('chat')}
            >
              <MessageCircle color={COLORS.primary} size={24} />
              <Text style={styles.supportCardTitle}>Live Chat</Text>
              <Text style={styles.supportCardDescription}>
                Chat with our support team
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.supportCard}
              onPress={() => setActiveSupportType('email')}
            >
              <Mail color={COLORS.primary} size={24} />
              <Text style={styles.supportCardTitle}>Email Support</Text>
              <Text style={styles.supportCardDescription}>
                Get help via email
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.faqSection}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
          {faqs.map((faq, index) => (
            <TouchableOpacity
              key={index}
              style={styles.faqItem}
              onPress={() => toggleExpanded(index)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.question}>{faq.question}</Text>
                {expandedIndex === index ? (
                  <ChevronUp color={COLORS.textSecondary} size={20} />
                ) : (
                  <ChevronDown color={COLORS.textSecondary} size={20} />
                )}
              </View>
              
              {expandedIndex === index && (
                <Text style={styles.answer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      
      <Modal
        visible={activeSupportType !== null}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        {activeSupportType === 'chat' ? (
          <LiveChat onClose={() => setActiveSupportType(null)} />
        ) : activeSupportType === 'email' ? (
          <EmailSupport onClose={() => setActiveSupportType(null)} />
        ) : null}
      </Modal>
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
  supportSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderDark,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  sectionDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  supportOptions: {
    flexDirection: 'row',
    gap: 16,
  },
  supportCard: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  supportCardTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: COLORS.textPrimary,
    marginTop: 12,
    marginBottom: 4,
  },
  supportCardDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  faqSection: {
    padding: 16,
  },
  faqItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: {
    flex: 1,
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: COLORS.textPrimary,
    marginRight: 12,
  },
  answer: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 12,
    lineHeight: 20,
  },
});