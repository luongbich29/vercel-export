import React, { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { colors, spacing, radius } from '@/constants/colors';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import { Search, ChevronDown } from 'lucide-react-native';

export default function ProductsScreen() {
  const router = useRouter();
  const { category: categoryParam } = useLocalSearchParams();
  const { products, categories, getProductsByCategory } = useProducts();

  const [selectedCategory, setSelectedCategory] = useState(categoryParam || null);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [searchText, setSearchText] = useState('');
  const [showSort, setShowSort] = useState(false);
  const [showPrice, setShowPrice] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = selectedCategory
      ? getProductsByCategory(selectedCategory as string)
      : products;

    // Search filter
    if (searchText) {
      filtered = filtered.filter(
        p =>
          p.name.toLowerCase().includes(searchText.toLowerCase()) ||
          p.short_description.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Price filter
    filtered = filtered.filter(
      p => p.base_price >= priceRange[0] && p.base_price <= priceRange[1]
    );

    // Sort
    if (sortBy === 'price_asc') {
      filtered.sort((a, b) => a.base_price - b.base_price);
    } else if (sortBy === 'price_desc') {
      filtered.sort((a, b) => b.base_price - a.base_price);
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0));
    } else {
      filtered.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));
    }

    return filtered;
  }, [selectedCategory, sortBy, priceRange, searchText, products, getProductsByCategory]);

  const renderProductGrid = () => {
    const pairs = [];
    for (let i = 0; i < filteredProducts.length; i += 2) {
      pairs.push([filteredProducts[i], filteredProducts[i + 1]]);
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
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sản phẩm</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Search size={18} color={colors.text.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm sản phẩm..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor={colors.text.muted}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Category Filter */}
        <View style={styles.filterSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[
                styles.categoryFilter,
                !selectedCategory && styles.categoryFilterActive,
              ]}
              onPress={() => setSelectedCategory(null)}
            >
              <Text
                style={[
                  styles.categoryFilterText,
                  !selectedCategory && styles.categoryFilterTextActive,
                ]}
              >
                Tất cả
              </Text>
            </TouchableOpacity>

            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryFilter,
                  selectedCategory === cat.id && styles.categoryFilterActive,
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text
                  style={[
                    styles.categoryFilterText,
                    selectedCategory === cat.id && styles.categoryFilterTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Sort and Filter Controls */}
        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setShowSort(!showSort)}
          >
            <Text style={styles.controlText}>Sắp xếp</Text>
            <ChevronDown size={16} color={colors.text.muted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setShowPrice(!showPrice)}
          >
            <Text style={styles.controlText}>Giá</Text>
            <ChevronDown size={16} color={colors.text.muted} />
          </TouchableOpacity>
        </View>

        {/* Sort Options */}
        {showSort && (
          <View style={styles.optionsPanel}>
            {['featured', 'price_asc', 'price_desc', 'newest', 'rating'].map(option => (
              <TouchableOpacity
                key={option}
                style={styles.optionItem}
                onPress={() => {
                  setSortBy(option);
                  setShowSort(false);
                }}
              >
                <Text
                  style={[
                    styles.optionText,
                    sortBy === option && styles.optionTextActive,
                  ]}
                >
                  {option === 'featured'
                    ? 'Nổi bật'
                    : option === 'price_asc'
                      ? 'Giá tăng dần'
                      : option === 'price_desc'
                        ? 'Giá giảm dần'
                        : option === 'newest'
                          ? 'Mới nhất'
                          : 'Đánh giá cao'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Price Filter */}
        {showPrice && (
          <View style={styles.optionsPanel}>
            <Text style={styles.priceLabel}>Phạm vi giá</Text>
            {[
              { label: 'Dưới 150.000 ₫', range: [0, 150000] },
              { label: '150.000 – 250.000 ₫', range: [150000, 250000] },
              { label: '250.000 – 350.000 ₫', range: [250000, 350000] },
              { label: 'Trên 350.000 ₫', range: [350000, 1000000] },
            ].map((item, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.optionItem}
                onPress={() => {
                  setPriceRange(item.range as [number, number]);
                  setShowPrice(false);
                }}
              >
                <Text style={styles.optionText}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          renderProductGrid()
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>Không tìm thấy sản phẩm</Text>
          </View>
        )}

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  backButton: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 24,
    color: colors.text.main,
  },
  headerTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: colors.text.main,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.background.white,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.sm,
    marginLeft: spacing.sm,
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.main,
  },
  filterSection: {
    paddingLeft: spacing.md,
    marginBottom: spacing.md,
  },
  categoryFilter: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.background.white,
    borderRadius: radius.pill,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  categoryFilterActive: {
    backgroundColor: colors.primary.gold,
    borderColor: colors.primary.gold,
  },
  categoryFilterText: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.main,
  },
  categoryFilterTextActive: {
    color: colors.background.white,
  },
  controlsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  controlButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.background.white,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  controlText: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.main,
  },
  optionsPanel: {
    backgroundColor: colors.background.white,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border.soft,
    overflow: 'hidden',
  },
  optionItem: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.soft,
  },
  optionText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.main,
  },
  optionTextActive: {
    fontFamily: 'Montserrat-SemiBold',
    color: colors.primary.gold,
  },
  priceLabel: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 12,
    color: colors.text.muted,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  productGrid: {
    paddingHorizontal: spacing.md,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  emptyStateText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
  },
});
