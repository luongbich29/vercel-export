import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, radius } from '@/constants/colors';
import { Button } from '@/components/Button';
import { ChevronLeft, Trash2 } from 'lucide-react-native';

export default function CartScreen() {
  const router = useRouter();
  const [discountCode, setDiscountCode] = useState('');
  const [appliedCode, setAppliedCode] = useState('');

  const handleApplyCode = () => {
    if (discountCode.toUpperCase() === 'SONGKHOE') {
      setAppliedCode('SONGKHOE');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft color={colors.text.main} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Giỏ hàng</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Empty State */}
        <View style={styles.emptySection}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Giỏ hàng trống</Text>
          <Text style={styles.emptyText}>Hãy thêm những sản phẩm yêu thích vào giỏ</Text>
          <Button
            text="Tiếp tục mua sắm"
            onPress={() => router.push('/(tabs)/products')}
            variant="primary"
            style={styles.emptyButton}
          />
        </View>

        {/* Discount Code Section */}
        <View style={styles.discountSection}>
          <Text style={styles.discountTitle}>Mã giảm giá</Text>
          <View style={styles.discountInput}>
            <TextInput
              style={styles.input}
              placeholder="Nhập mã SONGKHOE"
              value={discountCode}
              onChangeText={setDiscountCode}
              placeholderTextColor={colors.text.muted}
            />
            <TouchableOpacity
              style={styles.applyButton}
              onPress={handleApplyCode}
            >
              <Text style={styles.applyButtonText}>Áp dụng</Text>
            </TouchableOpacity>
          </View>
          {appliedCode && (
            <Text style={styles.appliedText}>Đã áp dụng mã {appliedCode} - Giảm 10%</Text>
          )}
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Mẹo mua sắm</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>💡</Text>
            <Text style={styles.infoText}>Mã SONGKHOE giúp bạn giảm 10% trên tất cả sản phẩm</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>🚚</Text>
            <Text style={styles.infoText}>
              Miễn phí vận chuyển cho đơn hàng từ 500.000 ₫
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>✓</Text>
            <Text style={styles.infoText}>Bảo hành đổi trả trong 7 ngày</Text>
          </View>
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: colors.text.main,
  },
  emptySection: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    marginHorizontal: spacing.md,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: colors.text.main,
    marginBottom: spacing.sm,
  },
  emptyText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  emptyButton: {
    alignSelf: 'flex-start',
  },
  discountSection: {
    paddingHorizontal: spacing.md,
    marginVertical: spacing.lg,
  },
  discountTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  discountInput: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background.white,
    borderWidth: 1,
    borderColor: colors.border.soft,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.main,
  },
  applyButton: {
    backgroundColor: colors.primary.gold,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    marginLeft: spacing.sm,
    justifyContent: 'center',
  },
  applyButtonText: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
    color: colors.background.white,
  },
  appliedText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 12,
    color: colors.status.success,
  },
  infoSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
    backgroundColor: colors.background.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  infoTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
    marginTop: 2,
  },
  infoText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 13,
    color: colors.text.muted,
    flex: 1,
    lineHeight: 19,
  },
});
