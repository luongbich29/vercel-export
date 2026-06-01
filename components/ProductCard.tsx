import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { colors, radius, spacing } from '@/constants/colors';
import { Product } from '@/types/product';
import { ShoppingCart } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.md * 3) / 2;

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
}

export function ProductCard({ product, onPress, onAddToCart }: ProductCardProps) {
  const primaryImage = product.images.find(img => img.is_primary) || product.images[0];

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: primaryImage.url }}
          style={styles.image}
          resizeMode="cover"
        />
        {product.badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{product.badge}</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <Text style={styles.shortDesc} numberOfLines={1}>
          {product.short_description}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>
            {product.price_range.display_min === product.price_range.display_max
              ? product.price_range.display_min
              : `${product.price_range.display_min} - ${product.price_range.display_max}`}
          </Text>
          <TouchableOpacity
            style={styles.cartButton}
            onPress={onAddToCart}
            activeOpacity={0.7}
          >
            <ShoppingCart size={16} color={colors.background.white} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: colors.background.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: cardWidth,
    backgroundColor: colors.background.cream,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.green.leafLight,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  badgeText: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 11,
    color: colors.green.leaf,
  },
  content: {
    padding: spacing.sm,
  },
  name: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 14,
    color: colors.text.main,
    marginBottom: 4,
  },
  shortDesc: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 12,
    color: colors.text.muted,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
    color: colors.primary.goldDark,
  },
  cartButton: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.primary.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
