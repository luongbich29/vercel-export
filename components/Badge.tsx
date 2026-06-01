import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/constants/colors';

interface BadgeProps {
  text: string;
  type?: 'success' | 'new' | 'premium' | 'default';
}

export function Badge({ text, type = 'default' }: BadgeProps) {
  return (
    <View style={[styles.badge, type === 'success' && styles.success]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.green.leafLight,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  success: {
    backgroundColor: colors.status.success,
  },
  text: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.green.leaf,
  },
});
