import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { colors, spacing, radius } from '@/constants/colors';
import { useProducts } from '@/hooks/useProducts';
import { Button } from '@/components/Button';
import { ChevronLeft, Heart, Share2 } from 'lucide-react-native';

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getProductById } = useProducts();
  const product = getProductById(id as string);

  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Sản phẩm không tìm thấy</Text>
      </View>
    );
  }

  const primaryImage = product.images.find(img => img.is_primary) || product.images[0];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft color={colors.text.main} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết sản phẩm</Text>
        <TouchableOpacity>
          <Heart color={colors.text.main} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: primaryImage.url }} style={styles.mainImage} />
          {product.badge && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{product.badge}</Text>
            </View>
          )}
        </View>

        {/* Image Thumbnails */}
        {product.images.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.thumbnailsContainer}
          >
            {product.images.map((image, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={() => setCurrentImageIndex(idx)}
              >
                <Image
                  source={{ uri: image.url }}
                  style={[
                    styles.thumbnail,
                    currentImageIndex === idx && styles.thumbnailActive,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Product Info */}
        <View style={styles.infoSection}>
          <Text style={styles.productName}>{product.name}</Text>

          {/* Price */}
          <View style={styles.priceContainer}>
            <Text style={styles.price}>
              {product.price_range.display_min === product.price_range.display_max
                ? product.price_range.display_min
                : `${product.price_range.display_min} - ${product.price_range.display_max}`}
            </Text>
            {product.rating.count > 0 && (
              <Text style={styles.rating}>
                ⭐ {product.rating.average} ({product.rating.count} đánh giá)
              </Text>
            )}
          </View>

          {/* Origin & Packaging */}
          <View style={styles.details}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Nguồn gốc:</Text>
              <Text style={styles.detailValue}>{product.origin}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Đóng gói:</Text>
              <Text style={styles.detailValue}>{product.packaging}</Text>
            </View>
          </View>

          {/* Short Description */}
          <Text style={styles.shortDesc}>{product.short_description}</Text>

          {/* Benefits */}
          <View style={styles.benefitsSection}>
            <Text style={styles.sectionTitle}>Lợi ích sức khỏe</Text>
            {product.benefits.map((benefit, idx) => (
              <View key={idx} style={styles.benefitItem}>
                <Text style={styles.bulletPoint}>•</Text>
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>

          {/* Full Description */}
          <View style={styles.descSection}>
            <Text style={styles.sectionTitle}>Mô tả chi tiết</Text>
            <Text style={styles.descText}>{product.description}</Text>
          </View>

          {/* Ingredients */}
          {product.ingredients && (
            <View style={styles.ingredientsSection}>
              <Text style={styles.sectionTitle}>Thành phần</Text>
              {Array.isArray(product.ingredients) ? (
                product.ingredients.map((ing, idx) => (
                  <Text key={idx} style={styles.ingredientItem}>
                    • {ing}
                  </Text>
                ))
              ) : (
                <Text style={styles.descText}>{product.ingredients}</Text>
              )}
            </View>
          )}

          {/* Storage */}
          <View style={styles.storageSection}>
            <Text style={styles.sectionTitle}>Cách bảo quản</Text>
            <Text style={styles.descText}>{product.storage}</Text>
          </View>

          {/* Tags */}
          {product.tags && (
            <View style={styles.tagsSection}>
              {product.tags.map((tag, idx) => (
                <View key={idx} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={{ height: spacing.xl }} />
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomBar}>
        {/* Variant Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.variantSelector}
        >
          {product.variants.map(variant => (
            <TouchableOpacity
              key={variant.id}
              style={[
                styles.variantButton,
                selectedVariant?.id === variant.id && styles.variantButtonActive,
              ]}
              onPress={() => setSelectedVariant(variant)}
            >
              <Text
                style={[
                  styles.variantButtonText,
                  selectedVariant?.id === variant.id && styles.variantButtonTextActive,
                ]}
              >
                {variant.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Quantity & Buttons */}
        <View style={styles.ctaContainer}>
          <View style={styles.quantityControl}>
            <TouchableOpacity
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
              style={styles.quantityButton}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.quantityValue}>{quantity}</Text>
            <TouchableOpacity
              onPress={() => setQuantity(quantity + 1)}
              style={styles.quantityButton}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          <Button
            text="Thêm vào giỏ"
            onPress={() => {}}
            variant="secondary"
            style={styles.addButton}
          />
          <Button text="Mua ngay" onPress={() => {}} variant="primary" style={styles.buyButton} />
        </View>
      </View>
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
    fontSize: 16,
    color: colors.text.main,
  },
  content: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.background.cream,
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.green.leafLight,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.green.leaf,
  },
  thumbnailsContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: radius.md,
    marginRight: spacing.sm,
    borderWidth: 2,
    borderColor: colors.border.soft,
  },
  thumbnailActive: {
    borderColor: colors.primary.gold,
  },
  infoSection: {
    paddingHorizontal: spacing.md,
  },
  productName: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  priceContainer: {
    marginBottom: spacing.md,
  },
  price: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 24,
    color: colors.primary.goldDark,
    marginBottom: spacing.xs,
  },
  rating: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
  },
  details: {
    backgroundColor: colors.background.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  detailItem: {
    marginBottom: spacing.sm,
  },
  detailLabel: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.muted,
  },
  detailValue: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.main,
    marginTop: 2,
  },
  shortDesc: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  benefitsSection: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  benefitItem: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  bulletPoint: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.primary.gold,
    marginRight: spacing.sm,
  },
  benefitText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.main,
    flex: 1,
  },
  descSection: {
    marginBottom: spacing.lg,
  },
  descText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    lineHeight: 21,
  },
  ingredientsSection: {
    marginBottom: spacing.lg,
  },
  ingredientItem: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.main,
    marginBottom: spacing.xs,
  },
  storageSection: {
    marginBottom: spacing.lg,
    backgroundColor: colors.green.leafLight,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  tagsSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  tag: {
    backgroundColor: colors.background.white,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  tagText: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.main,
  },
  bottomBar: {
    backgroundColor: colors.background.white,
    borderTopWidth: 1,
    borderTopColor: colors.border.soft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  variantSelector: {
    marginBottom: spacing.md,
  },
  variantButton: {
    backgroundColor: colors.background.cream,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  variantButtonActive: {
    backgroundColor: colors.primary.gold,
    borderColor: colors.primary.gold,
  },
  variantButtonText: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.main,
  },
  variantButtonTextActive: {
    color: colors.background.white,
  },
  ctaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.cream,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    gap: spacing.sm,
  },
  quantityButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
  },
  quantityValue: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 14,
    color: colors.text.main,
  },
  addButton: {
    flex: 1,
  },
  buyButton: {
    flex: 1.2,
  },
  errorText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 16,
    color: colors.text.muted,
    textAlign: 'center',
  },
});
