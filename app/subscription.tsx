import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Crown } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';

type PlanType = 'weekly' | 'monthly';

type Plan = {
  type: PlanType;
  price: number;
  features: string[];
  savings?: number;
};

const plans: Plan[] = [
  {
    type: 'weekly',
    price: 4.99,
    features: [
      'Unlimited streaming',
      'HD quality',
      'Watch on any device',
      'Cancel anytime',
      'No ads',
    ],
  },
  {
    type: 'monthly',
    price: 14.99,
    features: [
      'All weekly features',
      '4K Ultra HD',
      'Download for offline',
      'Priority support',
      'Early access to new releases',
    ],
    savings: 25,
  },
];

export default function SubscriptionScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('monthly');
  
  const handleSubscribe = () => {
    router.push('/payment-methods');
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
        <Text style={styles.title}>Choose Your Plan</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <Text style={styles.subtitle}>
          Select the perfect plan for your entertainment needs
        </Text>
        
        <View style={styles.plansContainer}>
          {plans.map((plan) => (
            <TouchableOpacity
              key={plan.type}
              style={[
                styles.planCard,
                selectedPlan === plan.type && styles.selectedPlan,
              ]}
              onPress={() => setSelectedPlan(plan.type)}
            >
              <View style={styles.planHeader}>
                <View style={styles.planTitleContainer}>
                  <Crown 
                    size={20} 
                    color={selectedPlan === plan.type ? COLORS.warning : COLORS.textSecondary} 
                  />
                  <Text style={[
                    styles.planTitle,
                    selectedPlan === plan.type && styles.selectedPlanText,
                  ]}>
                    {plan.type === 'weekly' ? 'Weekly' : 'Monthly'} Plan
                  </Text>
                </View>
                
                <View style={styles.priceContainer}>
                  <Text style={[
                    styles.price,
                    selectedPlan === plan.type && styles.selectedPlanText,
                  ]}>
                    ${plan.price}
                  </Text>
                  <Text style={[
                    styles.period,
                    selectedPlan === plan.type && styles.selectedPlanText,
                  ]}>
                    /{plan.type === 'weekly' ? 'week' : 'month'}
                  </Text>
                </View>
                
                {plan.savings && (
                  <View style={styles.savingsBadge}>
                    <Text style={styles.savingsText}>Save {plan.savings}%</Text>
                  </View>
                )}
              </View>
              
              <View style={styles.featuresContainer}>
                {plan.features.map((feature, index) => (
                  <View key={index} style={styles.featureRow}>
                    <Check 
                      size={16} 
                      color={selectedPlan === plan.type ? COLORS.primary : COLORS.textSecondary} 
                    />
                    <Text style={[
                      styles.featureText,
                      selectedPlan === plan.type && styles.selectedFeatureText,
                    ]}>
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          ))}
        </View>
        
        <TouchableOpacity 
          style={styles.subscribeButton}
          onPress={handleSubscribe}
        >
          <Text style={styles.subscribeButtonText}>
            Subscribe Now
          </Text>
        </TouchableOpacity>
        
        <Text style={styles.disclaimer}>
          By subscribing, you agree to our Terms of Service and Privacy Policy.
          You can cancel your subscription at any time.
        </Text>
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
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  plansContainer: {
    gap: 16,
    marginBottom: 24,
  },
  planCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: COLORS.borderDark,
  },
  selectedPlan: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(255, 77, 77, 0.1)',
  },
  planHeader: {
    marginBottom: 16,
  },
  planTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  planTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: COLORS.textPrimary,
    marginLeft: 8,
  },
  selectedPlanText: {
    color: COLORS.primary,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontFamily: 'Poppins-Bold',
    fontSize: 32,
    color: COLORS.textPrimary,
  },
  period: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  savingsBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  savingsText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.background,
  },
  featuresContainer: {
    gap: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
  selectedFeatureText: {
    color: COLORS.textPrimary,
  },
  subscribeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  subscribeButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: COLORS.background,
  },
  disclaimer: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
});