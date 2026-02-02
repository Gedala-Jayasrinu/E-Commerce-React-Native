import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Platform,
  Pressable,
  TextInput,
  useColorScheme,
  StatusBar,
} from 'react-native';

import CheckBox from '@react-native-community/checkbox';
import Entypo from 'react-native-vector-icons/Entypo';

import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../redux/store';
import { removeFromCart, incrementQuantity, decrementQuantity } from '../../redux/CartReducer';

import { useNavigation } from '@react-navigation/native';

type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

export default function CartScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const cart: CartItem[] = useSelector(
    (state: RootState) => state.cart.cart || []
  );

  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const toggleItem = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id)
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map(item => item.id));
    }
    setSelectAll(!selectAll);
  };

  const isSelected = (id: string) => selectedItems.includes(id);

  const selectedSubtotal = cart
    .filter(item => isSelected(item.id))
    .reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

  const deliveryFee = selectedItems.length > 0 ? 50 : 0;
  const total = selectedSubtotal + deliveryFee;

  const styles = createStyles(isDark);

  const renderItem = ({ item }: { item: CartItem }) => {
    const itemSubtotal = item.price * item.quantity;
    const selected = isSelected(item.id);

    return (
      <View style={[styles.itemContainer, selected && styles.itemContainerSelected]}>
        <CheckBox
          value={selected}
          onValueChange={() => toggleItem(item.id)}
          tintColors={{ true: '#6366F1', false: isDark ? '#475569' : '#CBD5E1' }}
          style={styles.checkbox}
        />

        <View style={styles.itemImageContainer}>
          <Image source={{ uri: item.image }} style={styles.itemImage} />
        </View>

        <View style={styles.itemDetails}>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {item.title}
          </Text>

          <View style={styles.priceRow}>
            <Text style={styles.itemPrice}>${item.price}</Text>
          </View>

          <View style={styles.quantitySection}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity 
                style={[
                  styles.quantityButton,
                  item.quantity <= 1 && styles.disabledQuantityButton
                ]}
                onPress={() => {
                  if (item.quantity > 1) {
                    dispatch(decrementQuantity(item.id));
                  }
                }}
                disabled={item.quantity <= 1}
              >
                <Entypo 
                  name="minus" 
                  size={16} 
                  color={item.quantity <= 1 ? (isDark ? '#475569' : '#CBD5E1') : '#6366F1'} 
                />
              </TouchableOpacity>

              <Text style={styles.quantity}>
                {item.quantity}
              </Text>

              <TouchableOpacity 
                style={styles.quantityButton}
                onPress={() => dispatch(incrementQuantity(item.id))}
              >
                <Entypo name="plus" size={16} color="#6366F1" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={() => dispatch(removeFromCart(item.id))}
              style={styles.deleteButton}
            >
              <Entypo name="trash" size={16} color="#EF4444" />
              <Text style={styles.deleteText}>Remove</Text>
            </TouchableOpacity>

            <View style={styles.stockBadge}>
              <Entypo name="check" size={12} color="#10B981" />
              <Text style={styles.stockText}>In Stock</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  if (cart.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <StatusBar
          barStyle={isDark ? "light-content" : "dark-content"}
          backgroundColor={styles.emptyContainer.backgroundColor}
        />
        <View style={styles.emptyContent}>
          <View style={styles.emptyIconContainer}>
            <Entypo name="shopping-cart" size={80} color={isDark ? '#475569' : '#CBD5E1'} />
          </View>
          <Text style={styles.emptyTitle}>
            Your Cart is Empty
          </Text>
          <Text style={styles.emptySubtitle}>
            Add items to get started with shopping
          </Text>
          <TouchableOpacity 
            style={styles.shopButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.shopButtonText}>Start Shopping</Text>
            <Entypo name="chevron-right" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={styles.header.backgroundColor}
      />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Entypo name="chevron-left" size={24} color={isDark ? '#F8FAFC' : '#1E293B'} />
          </Pressable>
          <Text style={styles.headerTitle}>Shopping Cart</Text>
          <View style={styles.headerRight}>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cart.length}</Text>
            </View>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Entypo
            name="magnifying-glass"
            size={20}
            color={isDark ? '#64748B' : '#94A3B8'}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search in cart..."
            placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
          />
        </View>

        {/* Delivery Location */}
        <Pressable style={styles.locationBar}>
          <Entypo name="location-pin" size={16} color="#6366F1" />
          <Text style={styles.locationText}>
            Deliver to Pathapatnam 532213
          </Text>
          <Entypo name="chevron-down" size={16} color={isDark ? '#94A3B8' : '#64748B'} />
        </Pressable>
      </View>

      {/* Select All */}
      <View style={styles.selectAllContainer}>
        <CheckBox
          value={selectAll}
          onValueChange={toggleSelectAll}
          tintColors={{ true: '#6366F1', false: isDark ? '#475569' : '#CBD5E1' }}
          style={styles.checkbox}
        />
        <Text style={styles.selectAllText}>
          Select All ({cart.length} items)
        </Text>
      </View>

      {/* Cart Items */}
      <FlatList
        data={cart}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />

      {/* Footer Summary */}
      <View style={styles.footer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Subtotal ({selectedItems.length} items)
            </Text>
            <Text style={styles.summaryValue}>
              ${selectedSubtotal.toFixed(2)}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>
              {deliveryFee > 0 ? `$${deliveryFee.toFixed(2)}` : 'FREE'}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Order Total</Text>
            <Text style={styles.totalValue}>
              ${total.toFixed(2)}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.checkoutBtn,
            selectedItems.length === 0 && styles.disabledBtn,
          ]}
          disabled={selectedItems.length === 0}
        >
          <Text style={styles.checkoutText}>
            Proceed to Checkout
          </Text>
          <Entypo name="chevron-right" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.continueButton}
        >
          <Text style={styles.continueText}>
            Continue Shopping
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
    },

    // Header Styles
    header: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      paddingTop: Platform.OS === 'android' ? 40 : 0,
      ...Platform.select({
        ios: {
          shadowColor: isDark ? '#000' : '#94A3B8',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerTitle: {
      flex: 1,
      fontSize: 20,
      fontWeight: '700',
      color: isDark ? '#F8FAFC' : '#1E293B',
      marginLeft: 12,
    },
    headerRight: {
      width: 40,
      alignItems: 'flex-end',
    },
    cartBadge: {
      backgroundColor: '#6366F1',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
      minWidth: 32,
      alignItems: 'center',
    },
    cartBadgeText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '700',
    },

    // Search Bar
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      marginHorizontal: 16,
      marginBottom: 12,
      paddingHorizontal: 16,
      height: 48,
      borderRadius: 12,
    },
    searchIcon: {
      marginRight: 12,
    },
    searchInput: {
      flex: 1,
      fontSize: 15,
      color: isDark ? '#F8FAFC' : '#0F172A',
      fontWeight: '500',
    },

    // Location Bar
    locationBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 16,
      paddingBottom: 12,
    },
    locationText: {
      fontSize: 13,
      color: isDark ? '#CBD5E1' : '#475569',
      fontWeight: '600',
      flex: 1,
    },

    // Select All
    selectAllContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginTop: 8,
      marginBottom: 4,
    },
    checkbox: {
      marginRight: 12,
    },
    selectAllText: {
      fontSize: 15,
      fontWeight: '600',
      color: isDark ? '#F8FAFC' : '#1E293B',
    },

    // List
    listContent: {
      paddingBottom: 16,
    },

    // Item Styles
    itemContainer: {
      flexDirection: 'row',
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      padding: 16,
      marginHorizontal: 8,
      marginVertical: 4,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: 'transparent',
      ...Platform.select({
        ios: {
          shadowColor: isDark ? '#000' : '#94A3B8',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    itemContainerSelected: {
      borderColor: '#6366F1',
      backgroundColor: isDark ? '#1E293B' : '#EEF2FF',
    },
    itemImageContainer: {
      width: 120,
      height: 120,
      backgroundColor: isDark ? '#334155' : '#F8FAFC',
      borderRadius: 12,
      marginHorizontal: 12,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
       marginLeft: 3, 
    },
    itemImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'contain',
    },
    itemDetails: {
      flex: 1,
      justifyContent: 'space-between',
    },
    itemTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#F8FAFC' : '#1E293B',
      marginBottom: 8,
      lineHeight: 20,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    itemPrice: {
      color: '#0000',
      fontWeight: '700',
      fontSize: 18,
      backgroundColor: 'white',
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 8,
    },
    stockBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#065F46' : '#D1FAE5',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
      gap: 6,
      marginLeft:10
    },
    stockText: {
      color: '#10B981',
      fontSize: 11,
      fontWeight: '600',
    },
    quantitySection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    quantityContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#334155' : '#F1F5F9',
      borderRadius: 10,
      padding: 4,
    },
    quantityButton: {
      width: 32,
      height: 32,
      borderRadius: 8,
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      justifyContent: 'center',
      alignItems: 'center',
    },
    disabledQuantityButton: {
      opacity: 0.5,
    },
    quantity: {
      marginHorizontal: 16,
      fontSize: 16,
      fontWeight: '700',
      color: isDark ? '#F8FAFC' : '#1E293B',
    },
    actionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    deleteButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: 6,
    },
    deleteText: {
      color: '#EF4444',
      fontSize: 13,
      fontWeight: '600',
    },

    // Footer Styles
    footer: {
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: Platform.OS === 'ios' ? 28 : 16,
      borderTopWidth: 1,
      borderTopColor: isDark ? '#334155' : '#E2E8F0',
      ...Platform.select({
        ios: {
          shadowColor: isDark ? '#000' : '#94A3B8',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 8,
        },
      }),
    },
    summaryCard: {
      backgroundColor: isDark ? '#334155' : '#F8FAFC',
      padding: 16,
      borderRadius: 12,
      marginBottom: 16,
    },
    summaryTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: isDark ? '#F8FAFC' : '#1E293B',
      marginBottom: 12,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    summaryLabel: {
      fontSize: 14,
      color: isDark ? '#CBD5E1' : '#64748B',
    },
    summaryValue: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#F8FAFC' : '#1E293B',
    },
    divider: {
      height: 1,
      backgroundColor: isDark ? '#475569' : '#CBD5E1',
      marginVertical: 12,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    totalLabel: {
      fontSize: 16,
      fontWeight: '700',
      color: isDark ? '#F8FAFC' : '#1E293B',
    },
    totalValue: {
      fontSize: 22,
      fontWeight: '700',
      color: '#6366F1',
    },

    // Buttons
    checkoutBtn: {
      flexDirection: 'row',
      backgroundColor: '#6366F1',
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginBottom: 12,
      ...Platform.select({
        ios: {
          shadowColor: '#6366F1',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    disabledBtn: {
      backgroundColor: isDark ? '#475569' : '#CBD5E1',
      ...Platform.select({
        ios: {
          shadowOpacity: 0,
        },
        android: {
          elevation: 0,
        },
      }),
    },
    checkoutText: {
      fontWeight: '700',
      fontSize: 16,
      color: '#fff',
    },
    continueButton: {
      paddingVertical: 12,
      alignItems: 'center',
    },
    continueText: {
      color: '#6366F1',
      fontSize: 15,
      fontWeight: '600',
    },

    // Empty State
    emptyContainer: {
      flex: 1,
      backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
    },
    emptyContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
    },
    emptyIconContainer: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: isDark ? '#1E293B' : '#F1F5F9',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 24,
    },
    emptyTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: isDark ? '#F8FAFC' : '#1E293B',
      marginBottom: 8,
    },
    emptySubtitle: {
      fontSize: 15,
      color: isDark ? '#94A3B8' : '#64748B',
      textAlign: 'center',
      marginBottom: 32,
    },
    shopButton: {
      flexDirection: 'row',
      backgroundColor: '#6366F1',
      paddingHorizontal: 32,
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: 'center',
      gap: 8,
      ...Platform.select({
        ios: {
          shadowColor: '#6366F1',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    shopButtonText: {
      fontWeight: '700',
      fontSize: 16,
      color: '#fff',
    },
  });