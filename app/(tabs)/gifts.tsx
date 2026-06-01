import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, radius } from '@/constants/colors';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';

const giftRecipients = [
  { id: 'all', label: 'Tất cả', icon: '🎁' },
  { id: 'father', label: 'Cha', icon: '👨' },
  { id: 'mother', label: 'Mẹ', icon: '👩' },
  { id: 'family', label: 'Gia đình', icon: '👨‍👩‍👧‍👦' },
];

export default function GiftsScreen() {
  const router = useRouter();
  const { getGiftProducts } = useProducts();
  const [selectedRecipient, setSelectedRecipient] = useState('all');

  const giftProducts = getGiftProducts();

  const renderGiftGrid = () => {
    const pairs = [];
    for (let i = 0; i < giftProducts.length; i += 2) {
      pairs.push([giftProducts[i], giftProducts[i + 1]]);
    }

    return (
      <View style={styles.productGrid}>
        {pairs.map((pair, idx) => (
          <View key={idx} style={styles.productRow}>
            {pair.map(product =>
              product ? (
                <ProductCard
                  key={product.id}
                  product={product}
                  onPress={() => router.push(`/(tabs)/products/detail/${product.id}`)}
                  onAddToCart={() => {}}
                />
              ) : (
                <View key="spacer" style={{ flex: 1 }} />
              )
            )}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quà tặng sức khỏe</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Gửi trọn yêu thương cho cả nhà</Text>
          <Text style={styles.heroSubtitle}>
            Chọn những hạt dinh dưỡng cao cấp làm quà tặng yêu thương
          </Text>
        </View>

        {/* Recipient Filter */}
        <View style={styles.filterSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterList}
          >
            {giftRecipients.map(recipient => (
              <TouchableOpacity
                key={recipient.id}
                style={[
                  styles.recipientChip,
                  selectedRecipient === recipient.id && styles.recipientChipActive,
                ]}
                onPress={() => setSelectedRecipient(recipient.id)}
              >
                <Text style={styles.recipientIcon}>{recipient.icon}</Text>
                <Text
                  style={[
                    styles.recipientLabel,
                    selectedRecipient === recipient.id && styles.recipientLabelActive,
                  ]}
                >
                  {recipient.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Gift Combos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bộ quà sức khỏe</Text>
          {renderGiftGrid()}
        </View>

        {/* Custom Gift Section */}
        <View style={styles.customGiftSection}>
          <Text style={styles.customGiftTitle}>Tùy chọn gói quà</Text>

          <TouchableOpacity style={styles.customOption}>
            <Text style={styles.customOptionIcon}>📦</Text>
            <View style={styles.customOptionContent}>
              <Text style={styles.customOptionTitle}>Gói quà đơn giản</Text>
              <Text style={styles.customOptionDesc}>Bao bì tinh tế</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.customOption}>
            <Text style={styles.customOptionIcon}>🎀</Text>
            <View style={styles.customOptionContent}>
              <Text style={styles.customOptionTitle}>Gói quà cao cấp</Text>
              <Text style={styles.customOptionDesc}>Bao bì sang trọng + lời chúc</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.customOption}>
            <Text style={styles.customOptionIcon}>💌</Text>
            <View style={styles.customOptionContent}>
              <Text style={styles.customOptionTitle}>Thêm lời nhắn</Text>
              <Text style={styles.customOptionDesc}>Lời chúc riêng từ bạn</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ height: spacing.lg }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.macadamia,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: colors.text.main,
  },
  heroSection: {
    backgroundColor: colors.green.leafLight,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  heroTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: colors.text.main,
    marginBottom: spacing.sm,
  },
  heroSubtitle: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    lineHeight: 20,
  },
  filterSection: {
    marginBottom: spacing.lg,
  },
  filterList: {
    paddingHorizontal: spacing.md,
  },
  recipientChip: {
    backgroundColor: colors.background.white,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.soft,
    alignItems: 'center',
  },
  recipientChipActive: {
    backgroundColor: colors.primary.gold,
    borderColor: colors.primary.gold,
  },
  recipientIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  recipientLabel: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.main,
  },
  recipientLabelActive: {
    color: colors.background.white,
  },
  section: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  productGrid: {
    flexDirection: 'column',
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  customGiftSection: {
    backgroundColor: colors.background.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  customGiftTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  customOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.soft,
  },
  customOptionIcon: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  customOptionContent: {
    flex: 1,
  },
  customOptionTitle: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 14,
    color: colors.text.main,
  },
  customOptionDesc: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 12,
    color: colors.text.muted,
    marginTop: 2,
  },
});
