import { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';

type Tab = {
  id: string;
  label: string;
  icon?: LucideIcon;
};

type TabSelectorProps = {
  tabs: Tab[];
  activeTab: string;
  onChangeTab: (tabId: string) => void;
};

export default function TabSelector({ tabs, activeTab, onChangeTab }: TabSelectorProps) {
  const scrollViewRef = useRef<ScrollView>(null);
  
  useEffect(() => {
    // Scroll to active tab (this is a simplified approach)
    const activeIndex = tabs.findIndex(tab => tab.id === activeTab);
    if (activeIndex !== -1 && scrollViewRef.current) {
      // Very simple estimation - could be improved with measurement
      const scrollX = activeIndex * 100; // Approximate width
      scrollViewRef.current.scrollTo({ x: scrollX, animated: true });
    }
  }, [activeTab, tabs]);
  
  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          const Icon = tab.icon;
          
          return (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => onChangeTab(tab.id)}
            >
              {Icon && <Icon color={isActive ? COLORS.primary : COLORS.textSecondary} size={18} />}
              <Text style={[
                styles.tabText, 
                isActive && styles.activeTabText,
                Icon && styles.tabTextWithIcon
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderDark,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: 'rgba(255, 77, 77, 0.15)',
  },
  tabText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  activeTabText: {
    color: COLORS.primary,
    fontFamily: 'Inter-SemiBold',
  },
  tabTextWithIcon: {
    marginLeft: 6,
  },
});