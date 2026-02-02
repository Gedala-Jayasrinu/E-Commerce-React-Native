import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  Pressable,
  useColorScheme,
  StatusBar,
  Platform,
} from "react-native";
import React, { useState } from "react";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import Entypo from "react-native-vector-icons/Entypo";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/CartReducer";
import { RootState } from "../../redux/store";

const { width } = Dimensions.get("window");

type Offer = {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  carouselImages?: string[];
  color?: string;
  size?: string;
  offer?: string;
};

type RouteParams = {
  params: {
    item: Offer;
  };
};

export default function ProductDetailsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RouteParams, "params">>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart.cart);

  const item = route.params?.item;

  if (!item) {
    return (
      <View style={[styles(isDark).container, styles(isDark).center]}>
        <Text style={styles(isDark).errorText}>No product data available</Text>
      </View>
    );
  }

  const images = item.carouselImages?.length
    ? item.carouselImages
    : [item.image];

  const addItemToCart = (item: Offer) => {
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);

    dispatch(
      addToCart({
        id: item.id.toString(),
        title: item.title,
        price: item.price,
        image: item.image,
      })
    );
  };

  const onScroll = (event: any) => {
    const newIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(newIndex);
  };

  const discount = item.oldPrice
    ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
    : 0;

  const styleSheet = styles(isDark);

  return (
    <View style={styleSheet.container}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={styleSheet.header.backgroundColor}
      />

      {/* Fixed Header Bar */}
      <View style={styleSheet.header}>
        <Pressable
          style={styleSheet.headerIconButton}
          onPress={() => navigation.goBack()}
        >
          <Entypo name="chevron-left" size={24} color={isDark ? "#F8FAFC" : "#1E293B"} />
        </Pressable>
        
        <Text style={styleSheet.headerTitle} numberOfLines={1}>
          Product Details
        </Text>
        
        <View style={styleSheet.headerRight}>
          <Pressable style={styleSheet.headerIconButton}>
            <Entypo name="heart-outlined" size={22} color={isDark ? "#F8FAFC" : "#1E293B"} />
          </Pressable>
          <Pressable style={styleSheet.headerIconButton}>
            <Entypo name="share" size={20} color={isDark ? "#F8FAFC" : "#1E293B"} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View style={styleSheet.carouselContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={onScroll}
            scrollEventThrottle={16}
          >
            {images.map((img, index) => (
              <View key={index} style={[styleSheet.imageContainer, { width }]}>
                <Image
                  source={{ uri: img }}
                  style={styleSheet.image}
                  resizeMode="contain"
                />
              </View>
            ))}
          </ScrollView>

          {/* Dots Indicator */}
          {images.length > 1 && (
            <View style={styleSheet.dotsContainer}>
              {images.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styleSheet.dot,
                    index === activeIndex && styleSheet.activeDot,
                  ]}
                />
              ))}
            </View>
          )}
        </View>

        {/* Product Info Card */}
        <View style={styleSheet.infoCard}>
          {/* Title and Badges */}
          <View style={styleSheet.titleSection}>
            <Text style={styleSheet.title}>{item.title}</Text>
            {discount > 0 && (
              <View style={styleSheet.discountBadge}>
                <Text style={styleSheet.discountText}>{discount}% OFF</Text>
              </View>
            )}
          </View>

          {/* Rating */}
          <View style={styleSheet.ratingContainer}>
            <View style={styleSheet.ratingBadge}>
              <Entypo name="star" size={14} color="#F59E0B" />
              <Text style={styleSheet.ratingText}>4.5</Text>
            </View>
            <Text style={styleSheet.reviewText}>• 2,847 ratings</Text>
          </View>

          {/* Price Section */}
          <View style={styleSheet.priceSection}>
            <View style={styleSheet.priceRow}>
              <Text style={styleSheet.price}>₹{item.price}</Text>
              {item.oldPrice && (
                <Text style={styleSheet.oldPrice}>₹{item.oldPrice}</Text>
              )}
            </View>
            <Text style={styleSheet.taxText}>Inclusive of all taxes</Text>
          </View>

          {/* Divider */}
          <View style={styleSheet.divider} />

          {/* Color and Size */}
          {(item.color || item.size) && (
            <View style={styleSheet.attributesSection}>
              {item.color && (
                <View style={styleSheet.attribute}>
                  <Text style={styleSheet.attributeLabel}>Color</Text>
                  <View style={styleSheet.attributeValue}>
                    <Text style={styleSheet.attributeText}>{item.color}</Text>
                  </View>
                </View>
              )}

              {item.size && (
                <View style={styleSheet.attribute}>
                  <Text style={styleSheet.attributeLabel}>Size</Text>
                  <View style={styleSheet.attributeValue}>
                    <Text style={styleSheet.attributeText}>{item.size}</Text>
                  </View>
                </View>
              )}
            </View>
          )}

          {/* Divider */}
          <View style={styleSheet.divider} />

          {/* Delivery Section */}
          <View style={styleSheet.deliverySection}>
            <View style={styleSheet.deliveryHeader}>
              <Entypo name="location-pin" size={20} color="#6366F1" />
              <Text style={styleSheet.deliveryTitle}>Delivery Options</Text>
            </View>
            <View style={styleSheet.deliveryCard}>
              <Entypo name="check" size={18} color="#10B981" />
              <Text style={styleSheet.deliveryText}>
                Deliver to <Text style={styleSheet.deliveryBold}>Pathapatnam 532213</Text>
              </Text>
            </View>
            <View style={styleSheet.deliveryCard}>
              <Entypo name="back-in-time" size={18} color="#6366F1" />
              <Text style={styleSheet.deliveryText}>
                Free delivery by <Text style={styleSheet.deliveryBold}>Tomorrow</Text>
              </Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styleSheet.divider} />

          {/* Features */}
          <View style={styleSheet.featuresSection}>
            <Text style={styleSheet.sectionTitle}>Key Features</Text>
            <View style={styleSheet.featureItem}>
              <Entypo name="shield" size={18} color="#10B981" />
              <Text style={styleSheet.featureText}>1 Year Warranty</Text>
            </View>
            <View style={styleSheet.featureItem}>
              <Entypo name="cycle" size={18} color="#6366F1" />
              <Text style={styleSheet.featureText}>7 Days Replacement</Text>
            </View>
            <View style={styleSheet.featureItem}>
              <Entypo name="credit-card" size={18} color="#F59E0B" />
              <Text style={styleSheet.featureText}>Cash on Delivery available</Text>
            </View>
          </View>

          {/* Spacing for bottom buttons */}
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styleSheet.bottomBar}>
        <Pressable
          onPress={() => addItemToCart(item)}
          style={[
            styleSheet.cartButton,
            addedToCart && styleSheet.cartButtonAdded,
          ]}
        >
          {addedToCart ? (
            <>
              <Entypo name="check" size={20} color="#fff" />
              <Text style={styleSheet.cartButtonText}>Added to Cart</Text>
            </>
          ) : (
            <>
              <Entypo name="shopping-bag" size={20} color="#6366F1" />
              <Text style={styleSheet.cartButtonTextPrimary}>Add to Cart</Text>
            </>
          )}
        </Pressable>

        <Pressable style={styleSheet.buyButton}>
          <Text style={styleSheet.buyButtonText}>Buy Now</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#0F172A" : "#F8FAFC",
    },
    center: {
      justifyContent: "center",
      alignItems: "center",
    },
    errorText: {
      fontSize: 16,
      color: isDark ? "#94A3B8" : "#64748B",
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingTop: Platform.OS === "android" ? 45 : 50,
      paddingBottom: 12,
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      ...Platform.select({
        ios: {
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    headerIconButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDark ? "#334155" : "#F1F5F9",
      justifyContent: "center",
      alignItems: "center",
    },
    headerTitle: {
      flex: 1,
      fontSize: 18,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#1E293B",
      textAlign: "left",
      marginHorizontal: 12,
    },
    headerRight: {
      flexDirection: "row",
      gap: 8,
    },
    carouselContainer: {
      position: "relative",
      backgroundColor: isDark ? "#0F172A" : "#F8FAFC",
    },
    imageContainer: {
      height: 400,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: isDark ? "#334155" : "#F8FAFC",
    },
    image: {
      width: "100%",
      height: "100%",
    },
    dotsContainer: {
      position: "absolute",
      bottom: 20,
      left: 0,
      right: 0,
      flexDirection: "row",
      justifyContent: "center",
      gap: 8,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: isDark ? "#475569" : "#CBD5E1",
    },
    activeDot: {
      backgroundColor: "#6366F1",
      width: 24,
    },
    infoCard: {
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      marginTop: 8,
      paddingHorizontal: 16,
      paddingTop: 20,
      paddingBottom: 20,
    },
    titleSection: {
      marginBottom: 12,
    },
    title: {
      fontSize: 20,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#0F172A",
      lineHeight: 28,
      marginBottom: 8,
    },
    discountBadge: {
      backgroundColor: "#6366F1",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
      alignSelf: "flex-start",
    },
    discountText: {
      color: "#fff",
      fontSize: 13,
      fontWeight: "700",
    },
    ratingContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 16,
    },
    ratingBadge: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? "#334155" : "#F1F5F9",
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 8,
      gap: 4,
    },
    ratingText: {
      fontSize: 14,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#1E293B",
    },
    reviewText: {
      fontSize: 14,
      color: isDark ? "#94A3B8" : "#64748B",
      marginLeft: 8,
    },
    priceSection: {
      marginBottom: 20,
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginBottom: 4,
    },
    price: {
      fontSize: 32,
      fontWeight: "700",
      color: "#0000",
    },
    oldPrice: {
      fontSize: 20,
      color: isDark ? "#64748B" : "#94A3B8",
      textDecorationLine: "line-through",
    },
    taxText: {
      fontSize: 13,
      color: isDark ? "#94A3B8" : "#64748B",
    },
    divider: {
      height: 1,
      backgroundColor: isDark ? "#334155" : "#E2E8F0",
      marginVertical: 20,
    },
    attributesSection: {
      flexDirection: "row",
      gap: 16,
      marginBottom: 20,
    },
    attribute: {
      flex: 1,
    },
    attributeLabel: {
      fontSize: 13,
      color: isDark ? "#94A3B8" : "#64748B",
      marginBottom: 8,
      fontWeight: "600",
    },
    attributeValue: {
      backgroundColor: isDark ? "#334155" : "#F8FAFC",
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: "#6366F1",
    },
    attributeText: {
      fontSize: 15,
      fontWeight: "600",
      color: isDark ? "#F8FAFC" : "#1E293B",
      textAlign: "center",
    },
    deliverySection: {
      marginBottom: 20,
    },
    deliveryHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 12,
    },
    deliveryTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#0F172A",
    },
    deliveryCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? "#334155" : "#F8FAFC",
      padding: 12,
      borderRadius: 12,
      marginBottom: 8,
      gap: 12,
    },
    deliveryText: {
      fontSize: 14,
      color: isDark ? "#CBD5E1" : "#475569",
      flex: 1,
    },
    deliveryBold: {
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#1E293B",
    },
    featuresSection: {
      marginBottom: 20,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#0F172A",
      marginBottom: 12,
    },
    featureItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingVertical: 10,
    },
    featureText: {
      fontSize: 14,
      color: isDark ? "#CBD5E1" : "#475569",
      fontWeight: "500",
    },
    bottomBar: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      paddingHorizontal: 16,
      paddingVertical: 12,
      paddingBottom: Platform.OS === "ios" ? 28 : 12,
      flexDirection: "row",
      gap: 12,
      borderTopWidth: 1,
      borderTopColor: isDark ? "#334155" : "#E2E8F0",
      ...Platform.select({
        ios: {
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 8,
        },
      }),
    },
    cartButton: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDark ? "#334155" : "#F1F5F9",
      paddingVertical: 14,
      borderRadius: 12,
      gap: 8,
      borderWidth: 2,
      borderColor: "#6366F1",
    },
    cartButtonAdded: {
      backgroundColor: "#10B981",
      borderColor: "#10B981",
    },
    cartButtonText: {
      fontSize: 15,
      fontWeight: "700",
      color: "#fff",
    },
    cartButtonTextPrimary: {
      fontSize: 15,
      fontWeight: "700",
      color: "#6366F1",
    },
    buyButton: {
      flex: 1,
      backgroundColor: "#6366F1",
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      ...Platform.select({
        ios: {
          shadowColor: "#6366F1",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    buyButtonText: {
      fontSize: 15,
      fontWeight: "700",
      color: "#fff",
    },
  });