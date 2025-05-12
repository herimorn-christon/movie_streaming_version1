import { View, Text, StyleSheet } from 'react-native';
import { Crown } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';

type SubscriptionBadgeProps = {
  type: 'weekly' | 'monthly';
};

export default function SubscriptionBadge({ type }: SubscriptionBadgeProps) {
  return (
    <View style={[styles.container, styles[type]]}>
      <Crown size={12} color={COLORS.background} />
      <Text style={styles.text}>
        {type === 'weekly' ? 'Weekly' : 'Monthly'} Plan
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  weekly: {
    backgroundColor: COLORS.secondary,
  },
  monthly: {
    backgroundColor: COLORS.warning,
  },
  text: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.background,
    marginLeft: 4,
  },
});