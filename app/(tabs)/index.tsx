import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, radius } from '@/constants/colors';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/Button';
import { Truck, RotateCcw, Headphones, Lock } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { categories, getFeaturedProducts, getNewProducts } = useProducts();
  const [cart, setCart] = useState<number>(0);

  const featuredProducts = getFeaturedProducts();
  const newProducts = getNewProducts();

  const handleAddToCart = () => {
    setCart(cart + 1);
  };

  const handleProductPress = (productId: string) => {
    router.push(`/(tabs)/products/detail/${productId}`);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>Macca Anh Quốc</Text>
          <Text style={styles.tagline}>Dinh dưỡng thượng hạng</Text>
        </View>
        <TouchableOpacity style={styles.cartButton} onPress={() => router.push('/cart')}>
          <Text style={styles.cartBadge}>{cart}</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Banner */}
      <View style={styles.heroBanner}>
        <Image
          source={{ uri: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg' }}
          style={styles.bannerImage}
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerTitle}>Hạt Macca Đắk Lắk</Text>
          <Text style={styles.bannerSubtitle}>Tươi ngon – Nguyên chất</Text>
          <Button
            text="Mua ngay"
            onPress={() => router.push('/(tabs)/products')}
            variant="primary"
            style={styles.bannerButton}
          />
        </View>
      </View>

      {/* Promo Banner */}
      <View style={styles.promoBanner}>
        <View style={styles.promoContent}>
          <Text style={styles.promoTitle}>Ưu đãi hôm nay</Text>
          <Text style={styles.promoText}>Nhập mã SONGKHOE</Text>
          <Text style={styles.promoDiscount}>Giảm 10%</Text>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Danh mục sản phẩm</Text>
        <FlatList
          data={categories}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.categoryChip}
              onPress={() => router.push(`/(tabs)/products?category=${item.id}`)}
            >
              <Text style={styles.categoryIcon}>{item.icon}</Text>
              <Text style={styles.categoryName}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Featured Products */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Bán chạy nhất</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/products')}>
            <Text style={styles.seeAll}>Xem tất cả</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.productGrid}>
          {featuredProducts.slice(0, 2).map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={() => handleProductPress(product.id)}
              onAddToCart={handleAddToCart}
            />
          ))}
        </View>
      </View>

      {/* New Products */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Sản phẩm mới</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/products')}>
            <Text style={styles.seeAll}>Xem tất cả</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.productGrid}>
          {newProducts.slice(0, 2).map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={() => handleProductPress(product.id)}
              onAddToCart={handleAddToCart}
            />
          ))}
        </View>
      </View>

      {/* Gift Section */}
      <View style={[styles.section, styles.giftSection]}>
        <Text style={styles.sectionTitle}>Món quà sức khỏe cho gia đình</Text>
        <Text style={styles.giftDescription}>
          Chọn những hạt dinh dưỡng cao cấp làm quà tặng yêu thương
        </Text>
        <Button
          text="Tư vấn quà tặng"
          onPress={() => router.push('/(tabs)/gifts')}
          variant="secondary"
        />
      </View>

      {/* Trust Section */}
      <View style={styles.trustSection}>
        <Text style={styles.trustTitle}>Cam kết chất lượng</Text>
        <View style={styles.trustGrid}>
          <View style={styles.trustItem}>
            <Truck color={colors.primary.gold} size={24} />
            <Text style={styles.trustText}>Miễn phí vận chuyển</Text>
          </View>
          <View style={styles.trustItem}>
            <RotateCcw color={colors.primary.gold} size={24} />
            <Text style={styles.trustText}>Bảo hành đổi trả</Text>
          </View>
          <View style={styles.trustItem}>
            <Headphones color={colors.primary.gold} size={24} />
            <Text style={styles.trustText}>Hỗ trợ 24/7</Text>
          </View>
          <View style={styles.trustItem}>
            <Lock color={colors.primary.gold} size={24} />
            <Text style={styles.trustText}>Thanh toán bảo mật</Text>
          </View>
        </View>
      </View>

      {/* From Farm Section */}
      <View style={styles.section}>
        <Image
          source={{ uri: 'https://images.pexels.com/photos/2873751/pexels-photo-2873751.jpeg' }}
          style={styles.storyImage}
        />
        <View style={styles.storyContent}>
          <Text style={styles.storyTitle}>Từ nông trại Đắk Lắk</Text>
          <Text style={styles.storyText}>
            Thu hoạch trực tiếp từ các trang trại chất lượng, xử lý chuyên nghiệp, không chất bảo quản
          </Text>
          <Button
            text="Khám phá câu chuyện"
            onPress={() => router.push('/(tabs)/story')}
            variant="secondary"
            style={styles.storyButton}
          />
        </View>
      </View>

      <View style={styles.footer} />
    </ScrollView>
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
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  logo: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: colors.primary.gold,
  },
  tagline: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 12,
    color: colors.text.muted,
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primary.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadge: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.background.white,
  },
  heroBanner: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    height: 200,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
    padding: spacing.lg,
  },
  bannerTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 22,
    color: colors.background.white,
    marginBottom: spacing.xs,
  },
  bannerSubtitle: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.background.white,
    marginBottom: spacing.md,
  },
  bannerButton: {
    alignSelf: 'flex-start',
  },
  promoBanner: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    backgroundColor: colors.primary.goldLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  promoContent: {},
  promoTitle: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 14,
    color: colors.brown.earth,
  },
  promoText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 12,
    color: colors.text.muted,
    marginVertical: 4,
  },
  promoDiscount: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: colors.primary.goldDark,
  },
  section: {
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: colors.text.main,
  },
  seeAll: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.primary.gold,
  },
  categoriesList: {
    paddingRight: spacing.md,
  },
  categoryChip: {
    backgroundColor: colors.background.white,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.soft,
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  categoryName: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 11,
    color: colors.text.main,
  },
  productGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  giftSection: {
    backgroundColor: colors.green.leafLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
  },
  giftDescription: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.main,
    marginVertical: spacing.md,
  },
  trustSection: {
    backgroundColor: colors.background.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  trustTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  trustGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  trustItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  trustText: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.main,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  storyImage: {
    width: '100%',
    height: 200,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
  },
  storyContent: {
    backgroundColor: colors.background.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  storyTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
    marginBottom: spacing.sm,
  },
  storyText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  storyButton: {
    alignSelf: 'flex-start',
  },
  footer: {
    height: spacing.lg,
  },
});
