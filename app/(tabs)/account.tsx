import React from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { colors, spacing, radius } from '@/constants/colors';
import {
  User,
  ShoppingHistory,
  MapPin,
  Heart,
  Ticket,
  HelpCircle,
  LogOut,
} from 'lucide-react-native';

const menuItems = [
  { icon: User, label: 'Hồ sơ của tôi', subtitle: 'Thông tin cá nhân' },
  { icon: ShoppingHistory, label: 'Đơn hàng', subtitle: 'Theo dõi đơn hàng' },
  { icon: MapPin, label: 'Địa chỉ', subtitle: 'Địa chỉ giao hàng' },
  { icon: Heart, label: 'Yêu thích', subtitle: 'Sản phẩm yêu thích' },
  { icon: Ticket, label: 'Mã giảm giá', subtitle: 'Voucher & khuyến mãi' },
  { icon: HelpCircle, label: 'Hỗ trợ', subtitle: 'Liên hệ và FAQ' },
];

export default function AccountScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tài khoản</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Khách hàng</Text>
            <Text style={styles.profileEmail}>Đăng nhập để xem thông tin</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity key={idx} style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <item.icon color={colors.primary.gold} size={24} />
                <View style={styles.menuItemText}>
                  <Text style={styles.menuItemLabel}>{item.label}</Text>
                  <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Store Contact Info */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Liên hệ cửa hàng</Text>

          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Điện thoại</Text>
            <TouchableOpacity>
              <Text style={styles.contactValue}>0971 678 150</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Email</Text>
            <TouchableOpacity>
              <Text style={styles.contactValue}>maccaanhquoc98@gmail.com</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Địa chỉ</Text>
            <Text style={styles.contactValue}>
              234 Hải Hà, Ea Tân, Krông Năng, Đắk Lắk
            </Text>
          </View>
        </View>

        {/* Policies */}
        <View style={styles.policySection}>
          <Text style={styles.policyTitle}>Chính sách</Text>

          <TouchableOpacity style={styles.policyItem}>
            <Text style={styles.policyItemText}>Chính sách vận chuyển</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.policyItem}>
            <Text style={styles.policyItemText}>Chính sách đổi trả</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.policyItem}>
            <Text style={styles.policyItemText}>Điều khoản sử dụng</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.policyItem}>
            <Text style={styles.policyItemText}>Chính sách bảo mật</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <LogOut color={colors.status.danger} size={20} />
          <Text style={styles.logoutText}>Đăng xuất</Text>
        </TouchableOpacity>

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
  profileCard: {
    flexDirection: 'row',
    backgroundColor: colors.background.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  profileAvatar: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.primary.goldLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 28,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
  },
  profileEmail: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 12,
    color: colors.text.muted,
    marginTop: 2,
  },
  menuSection: {
    backgroundColor: colors.background.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.soft,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  menuItemLabel: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 14,
    color: colors.text.main,
  },
  menuItemSubtitle: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 12,
    color: colors.text.muted,
    marginTop: 2,
  },
  chevron: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: colors.text.muted,
  },
  contactSection: {
    backgroundColor: colors.background.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  contactTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  contactInfo: {
    marginBottom: spacing.md,
  },
  contactLabel: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.muted,
  },
  contactValue: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.primary.gold,
    marginTop: 4,
  },
  policySection: {
    backgroundColor: colors.background.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  policyTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  policyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.soft,
  },
  policyItemText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.main,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.background.white,
    borderWidth: 2,
    borderColor: colors.status.danger,
    gap: spacing.sm,
  },
  logoutText: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
    color: colors.status.danger,
  },
});
