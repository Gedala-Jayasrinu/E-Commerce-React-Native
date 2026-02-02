import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Platform,
  ScrollView,
  Pressable,
  TextInput,
  Image,
  StatusBar,
  useColorScheme,
  Dimensions,
} from "react-native";
import React, { useEffect, useState } from "react";
import Entypo from "react-native-vector-icons/Entypo";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/StackNavigator";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import Modal from "react-native-modal";

const { width } = Dimensions.get("window");

export default function BlinkMartHomeScreen() {
  type Product = {
    id: number;
    title: string;
    price: number;
    image: string;
  };
  type HomeNavProp = NativeStackNavigationProp<RootStackParamList, "Main">;

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [products, setProducts] = useState<Product[]>([]);
  const navigation = useNavigation<HomeNavProp>();
  const cart = useSelector((state: RootState) => state.cart.cart);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
      } catch (error) {
        console.log("error message", error);
      }
    };
    fetchData();
  }, []);

  const categories = [
    {
      id: "0",
      image: "https://m.media-amazon.com/images/I/41EcYoIZhIL._AC_SY400_.jpg",
      name: "Home",
    },
    {
      id: "1",
      image: "https://m.media-amazon.com/images/G/31/img20/Events/Jup21dealsgrid/blockbuster.jpg",
      name: "Deals",
    },
    {
      id: "2",
      image: "https://images-eu.ssl-images-amazon.com/images/I/31dXEvtxidL._AC_SX368_.jpg",
      name: "Electronics",
    },
    {
      id: "3",
      image: "https://m.media-amazon.com/images/G/31/img20/Events/Jup21dealsgrid/All_Icons_Template_1_icons_01.jpg",
      name: "Mobiles",
    },
    {
      id: "4",
      image: "https://m.media-amazon.com/images/G/31/img20/Events/Jup21dealsgrid/music.jpg",
      name: "Music",
    },
    {
      id: "5",
      image: "https://m.media-amazon.com/images/I/51dZ19miAbL._AC_SY350_.jpg",
      name: "Fashion",
    },
  ];

  const deals = [
    {
      id: "20",
      title: "OnePlus Nord CE 3 Lite 5G (Pastel Lime, 8GB RAM, 128GB Storage)",
      oldPrice: 25000,
      price: 19000,
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/31/wireless_products/ssserene/weblab_wf/xcm_banners_2022_in_bau_wireless_dec_580x800_once3l_v2_580x800_in-en.jpg",
      carouselImages: [
        "https://m.media-amazon.com/images/I/61QRgOgBx0L._SX679_.jpg",
        "https://m.media-amazon.com/images/I/61uaJPLIdML._SX679_.jpg",
        "https://m.media-amazon.com/images/I/510YZx4v3wL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/61J6s1tkwpL._SX679_.jpg",
      ],
      color: "Stellar Green",
      size: "6 GB RAM 128GB Storage",
    },
    {
      id: "30",
      title:
        "Samsung Galaxy S20 FE 5G (Cloud Navy, 8GB RAM, 128GB Storage) with No Cost EMI & Additional Exchange Offers",
      oldPrice: 74000,
      price: 26000,
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/31/img23/Wireless/Samsung/SamsungBAU/S20FE/GW/June23/BAU-27thJune/xcm_banners_2022_in_bau_wireless_dec_s20fe-rv51_580x800_in-en.jpg",
      carouselImages: [
        "https://m.media-amazon.com/images/I/81vDZyJQ-4L._SY879_.jpg",
        "https://m.media-amazon.com/images/I/61vN1isnThL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/71yzyH-ohgL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/61vN1isnThL._SX679_.jpg",
      ],
      color: "Cloud Navy",
      size: "8 GB RAM 128GB Storage",
    },
    {
      id: "40",
      title:
        "Samsung Galaxy M14 5G (ICY Silver, 4GB, 128GB Storage) | 50MP Triple Cam | 6000 mAh Battery | 5nm Octa-Core Processor | Android 13 | Without Charger",
      oldPrice: 16000,
      price: 14000,
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/31/img23/Wireless/Samsung/CatPage/Tiles/June/xcm_banners_m14_5g_rv1_580x800_in-en.jpg",
      carouselImages: [
        "https://m.media-amazon.com/images/I/817WWpaFo1L._SX679_.jpg",
        "https://m.media-amazon.com/images/I/81KkF-GngHL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/61IrdBaOhbL._SX679_.jpg",
      ],
      color: "Icy Silver",
      size: "6 GB RAM 64GB Storage",
    },
    {
      id: "41",
      title:
        "realme narzo N55 (Prime Blue, 4GB+64GB) 33W Segment Fastest Charging | Super High-res 64MP Primary AI Camera",
      oldPrice: 12999,
      price: 10999,
      image:
        "https://images-eu.ssl-images-amazon.com/images/G/31/tiyesum/N55/June/xcm_banners_2022_in_bau_wireless_dec_580x800_v1-n55-marchv2-mayv3-v4_580x800_in-en.jpg",
      carouselImages: [
        "https://m.media-amazon.com/images/I/41Iyj5moShL._SX300_SY300_QL70_FMwebp_.jpg",
        "https://m.media-amazon.com/images/I/61og60CnGlL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/61twx1OjYdL._SX679_.jpg",
      ],
    },
  ];

  const offers = [
    {
      id: "0",
      title:
        "Oppo Enco Air3 Pro True Wireless in Ear Earbuds with Industry First Composite Bamboo Fiber, 49dB ANC, 30H Playtime, 47ms Ultra Low Latency,Fast Charge,BT 5.3 (Green)",
      offer: "72% off",
      oldPrice: 7500,
      price: 4500,
      image:
        "https://m.media-amazon.com/images/I/61a2y1FCAJL._AC_UL640_FMwebp_QL65_.jpg",
      carouselImages: [
        "https://m.media-amazon.com/images/I/61a2y1FCAJL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/71DOcYgHWFL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/71LhLZGHrlL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/61Rgefy4ndL._SX679_.jpg",
      ],
      color: "Green",
      size: "Normal",
    },
    {
      id: "1",
      title:
        "Fastrack Limitless FS1 Pro Smart Watch|1.96 Super AMOLED Arched Display with 410x502 Pixel Resolution|SingleSync BT Calling|NitroFast Charging|110+ Sports Modes|200+ Watchfaces|Upto 7 Days Battery",
      offer: "40%",
      oldPrice: 7955,
      price: 3495,
      image: "https://m.media-amazon.com/images/I/41mQKmbkVWL._AC_SY400_.jpg",
      carouselImages: [
        "https://m.media-amazon.com/images/I/71h2K2OQSIL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/71BlkyWYupL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/71c1tSIZxhL._SX679_.jpg",
      ],
      color: "black",
      size: "Normal",
    },
    {
      id: "2",
      title: "Aishwariya System On Ear Wireless On Ear Bluetooth Headphones",
      offer: "40%",
      oldPrice: 7955,
      price: 3495,
      image: "https://m.media-amazon.com/images/I/41t7Wa+kxPL._AC_SY400_.jpg",
      carouselImages: ["https://m.media-amazon.com/images/I/41t7Wa+kxPL.jpg"],
      color: "black",
      size: "Normal",
    },
    {
      id: "3",
      title:
        "Fastrack Limitless FS1 Pro Smart Watch|1.96 Super AMOLED Arched Display with 410x502 Pixel Resolution|SingleSync BT Calling|NitroFast Charging|110+ Sports Modes|200+ Watchfaces|Upto 7 Days Battery",
      offer: "40%",
      oldPrice: 24999,
      price: 19999,
      image: "https://m.media-amazon.com/images/I/71k3gOik46L._AC_SY400_.jpg",
      carouselImages: [
        "https://m.media-amazon.com/images/I/41bLD50sZSL._SX300_SY300_QL70_FMwebp_.jpg",
        "https://m.media-amazon.com/images/I/616pTr2KJEL._SX679_.jpg",
        "https://m.media-amazon.com/images/I/71wSGO0CwQL._SX679_.jpg",
      ],
      color: "Norway Blue",
      size: "8GB RAM, 128GB Storage",
    },
  ];

  const styles = createStyles(isDark);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={styles.header.backgroundColor}
      />

      {/* Header with Search */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <Entypo name="flash" size={24} color="#fff" />
            </View>
            <Text style={styles.logoText}>BlinkMart</Text>
          </View>

          <View style={styles.headerActions}>
            {/* <Pressable style={styles.iconButton}>
              <Entypo
                name="bell"
                size={24}
                color={isDark ? "#F8FAFC" : "#1E293B"}
              />
              {cart.length > 0 && <View style={styles.badge} />}
            </Pressable>
            <Pressable
              style={styles.iconButton}
              onPress={() => navigation.navigate("Cart")}
            >
              <Entypo
                name="shopping-cart"
                size={24}
                color={isDark ? "#F8FAFC" : "#1E293B"}
              />
              {cart.length > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cart.length}</Text>
                </View>
              )}
            </Pressable> */}
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Entypo
            name="magnifying-glass"
            size={20}
            color={isDark ? "#64748B" : "#94A3B8"}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery("")}>
              <Entypo
                name="circle-with-cross"
                size={20}
                color={isDark ? "#64748B" : "#94A3B8"}
              />
            </Pressable>
          )}
        </View>

        {/* Delivery Location */}
        <Pressable
          onPress={() => setModalVisible(true)}
          style={styles.locationBar}
        >
          <Entypo name="location-pin" size={16} color="#6366F1" />
          <Text style={styles.locationText}>Deliver to Pathapatnam 532213</Text>
          <Entypo
            name="chevron-down"
            size={16}
            color={isDark ? "#94A3B8" : "#64748B"}
          />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((item) => (
              <Pressable key={item.id} style={styles.categoryCard}>
                <View style={styles.categoryImageContainer}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.categoryImage}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.categoryName}>{item.name}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Featured Banner */}
        <View style={styles.bannerContainer}>
          <View style={styles.banner}>
            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>Special Offer</Text>
              <Text style={styles.bannerSubtitle}>
                Get up to 50% off on selected items
              </Text>
              <Pressable style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>Shop Now</Text>
                <Entypo name="chevron-right" size={16} color="#6366F1" />
              </Pressable>
            </View>
            <Entypo name="gift" size={80} color="rgba(255,255,255,0.2)" />
          </View>
        </View>

        {/* Trending Deals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Deals</Text>
            <Pressable>
              <Text style={styles.seeAllText}>See All</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dealsContainer}
          >
            {deals.map((item) => (
              <Pressable
                key={item.id}
                style={styles.dealCard}
                onPress={() =>
                  navigation.navigate("ProductDetails", {
                    item: item,
                  })
                }
              >
                <View style={styles.dealImageContainer}>
                  <Image
                    style={styles.dealImage}
                    source={{ uri: item?.image }}
                  />
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>
                      {Math.round(
                        ((item.oldPrice - item.price) / item.oldPrice) * 100
                      )}
                      % OFF
                    </Text>
                  </View>
                </View>
                <View style={styles.dealInfo}>
                  <Text style={styles.dealTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <View style={styles.priceContainer}>
                    <Text style={styles.dealPrice}>${item.price}</Text>
                    <Text style={styles.dealOldPrice}>${item.oldPrice}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Today's Offers */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Offers</Text>
            <Pressable>
              <Text style={styles.seeAllText}>See All</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.offersContainer}
          >
            {offers.map((item) => (
              <Pressable
                key={item.id}
                style={styles.offerCard}
                onPress={() =>
                  navigation.navigate("ProductDetails", {
                    item: item,
                  })
                }
              >
                <Image style={styles.offerImage} source={{ uri: item?.image }} />
                <View style={styles.offerBadge}>
                  <Text style={styles.offerBadgeText}>{item?.offer}</Text>
                </View>
                <Text style={styles.offerTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <View style={styles.offerPriceContainer}>
                  <Text style={styles.offerPrice}>${item.price}</Text>
                  <Text style={styles.offerOldPrice}>${item.oldPrice}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Featured Products Grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <Pressable>
              <Text style={styles.seeAllText}>See All</Text>
            </Pressable>
          </View>
          <View style={styles.productsGrid}>
            {products.slice(0, 6).map((item) => (
              <Pressable
                key={item.id}
                style={styles.productCard}
                onPress={() =>
                  navigation.navigate("ProductDetails", {
                    item: item,
                  })
                }
              >
                <View style={styles.productImageContainer}>
                  <Image
                    style={styles.productImage}
                    source={{ uri: item.image }}
                  />
                </View>
                <Text style={styles.productTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <View style={styles.productFooter}>
                  <Text style={styles.productPrice}>${item.price}</Text>
                  <View style={styles.ratingContainer}>
                    <Entypo name="star" size={14} color="#F59E0B" />
                    <Text style={styles.ratingText}>4.5</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Location Modal */}
      <Modal
        isVisible={modalVisible}
        onBackdropPress={() => setModalVisible(false)}
        onBackButtonPress={() => setModalVisible(false)}
        onSwipeComplete={() => setModalVisible(false)}
        swipeDirection={["down"]}
        style={styles.bottomModal}
        propagateSwipe={true}
        avoidKeyboard={true}
        useNativeDriver={true}
        hideModalContentWhileAnimating={true}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHandle} />
          <Text style={styles.modalTitle}>Choose Your Location</Text>
          <Text style={styles.modalSubtitle}>
            Select a delivery location to see product availability
          </Text>

          <Pressable
            onPress={() => {
              setModalVisible(false);
              setTimeout(() => {
                navigation.navigate("Address");
              }, 300);
            }}
            style={styles.addAddressCard}
          >
            <Entypo name="add-to-list" size={32} color="#6366F1" />
            <Text style={styles.addAddressText}>
              Add an Address or pick-up point
            </Text>
          </Pressable>

          <View style={styles.locationOptions}>
            <Pressable style={styles.locationOption}>
              <View style={styles.locationIconContainer}>
                <Entypo name="keyboard" size={20} color="#6366F1" />
              </View>
              <Text style={styles.locationOptionText}>
                Enter an Indian pincode
              </Text>
              <Entypo name="chevron-right" size={20} color="#94A3B8" />
            </Pressable>

            <Pressable style={styles.locationOption}>
              <View style={styles.locationIconContainer}>
                <Entypo name="location" size={20} color="#6366F1" />
              </View>
              <Text style={styles.locationOptionText}>
                Use my current location
              </Text>
              <Entypo name="chevron-right" size={20} color="#94A3B8" />
            </Pressable>

            <Pressable style={styles.locationOption}>
              <View style={styles.locationIconContainer}>
                <Entypo name="globe" size={20} color="#6366F1" />
              </View>
              <Text style={styles.locationOptionText}>
                Deliver outside India
              </Text>
              <Entypo name="chevron-right" size={20} color="#94A3B8" />
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const createStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#0F172A" : "#F8FAFC",
    },
    scrollView: {
      flex: 1,
    },
    header: {
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      paddingTop: Platform.OS === "android" ? 25 : 0,
      paddingBottom: 12,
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
    headerTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    logoContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    logoIcon: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "#6366F1",
      justifyContent: "center",
      alignItems: "center",
    },
    logoText: {
      fontSize: 20,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#1E293B",
      letterSpacing: -0.5,
    },
    headerActions: {
      flexDirection: "row",
      gap: 12,
    },
    iconButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDark ? "#334155" : "#F1F5F9",
      justifyContent: "center",
      alignItems: "center",
    },
    badge: {
      position: "absolute",
      top: 8,
      right: 8,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: "#EF4444",
    },
    cartBadge: {
      position: "absolute",
      top: 6,
      right: 6,
      minWidth: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: "#EF4444",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 4,
    },
    cartBadgeText: {
      color: "#fff",
      fontSize: 10,
      fontWeight: "700",
    },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? "#334155" : "#F1F5F9",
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
      color: isDark ? "#F8FAFC" : "#0F172A",
      fontWeight: "500",
    },
    locationBar: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 16,
    },
    locationText: {
      fontSize: 13,
      color: isDark ? "#CBD5E1" : "#475569",
      fontWeight: "600",
      flex: 1,
    },
    section: {
      marginTop: 15,
      marginBottom: 8,
      
    },
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#0F172A",
      letterSpacing: -0.3,
      marginBottom: 10,
     paddingHorizontal:16 
    },
    seeAllText: {
      fontSize: 14,
      color: "#6366F1",
      fontWeight: "600",
    },
    categoriesContainer: {
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    categoryCard: {
      alignItems: "center",
      marginRight: 20,
      width: 80,
    },
    categoryImageContainer: {
      width: 70,
      height: 70,
      borderRadius: 35,
      backgroundColor: isDark ? "#334155" : "#F8FAFC",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 8,
      
       overflow: "hidden",
      ...Platform.select({
        ios: {
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    categoryImage: {
      width: "100%",
      height: "100%",
      resizeMode:"contain"
    },
    categoryName: {
      fontSize: 12,
      fontWeight: "600",
      color: isDark ? "#CBD5E1" : "#475569",
      textAlign: "center",
    },
    bannerContainer: {
      paddingHorizontal: 16,
      marginTop: 12,
    },
    banner: {
      backgroundColor: "#6366F1",
      borderRadius: 16,
      padding: 20,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      overflow: "hidden",
    },
    bannerContent: {
      flex: 1,
    },
    bannerTitle: {
      fontSize: 24,
      fontWeight: "700",
      color: "#fff",
      marginBottom: 4,
    },
    bannerSubtitle: {
      fontSize: 14,
      color: "rgba(255,255,255,0.9)",
      marginBottom: 16,
    },
    bannerButton: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#fff",
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignSelf: "flex-start",
      gap: 6,
    },
    bannerButtonText: {
      fontSize: 14,
      fontWeight: "700",
      color: "#6366F1",
    },
    dealsContainer: {
      paddingHorizontal: 16,
      paddingVertical: 4,
    },
    dealCard: {
      width: width * 0.7,
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      borderRadius: 16,
      overflow: "hidden",
      marginRight: 16,
      ...Platform.select({
        ios: {
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 3,
        },
      }),
    },
 dealImageContainer: {
  position: "relative",
  width: "100%",           // full width
  height: 200,             // fixed height for consistency
  borderRadius: 12,
  overflow: "hidden",      // prevents image overflow
  backgroundColor: isDark ? "#334155" : "#F8FAFC",
  justifyContent: "center", 
  alignItems: "center",
},

dealImage: {
  width: "100%",
  height: 200,
  resizeMode: "contain", // spreads image across without whitespace
},

    discountBadge: {
      position: "absolute",
      top: 12,
      right: 12,
      backgroundColor: "#6366F1",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
    },
    discountText: {
      color: "#fff",
      fontSize: 12,
      fontWeight: "700",
    },
    dealInfo: {
      padding: 12,
    },
    dealTitle: {
      fontSize: 14,
      fontWeight: "600",
      color: isDark ? "#F8FAFC" : "#1E293B",
      marginBottom: 8,
      height: 40,
    },
    priceContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    dealPrice: {
      fontSize: 18,
      fontWeight: "700",
      color: "#0000",
    },
    dealOldPrice: {
      fontSize: 14,
      color: isDark ? "#64748B" : "#94A3B8",
      textDecorationLine: "line-through",
    },
    offersContainer: {
      paddingHorizontal: 16,
      paddingVertical: 4,
    },
   offerCard: {
      width: 160,
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      borderRadius: 12,
      overflow: "hidden", // Crucial: clips the image to the border radius
      marginRight: 16,
      ...Platform.select({
        ios: {
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 3,
        },
      }),
    },
 offerImage: {
      width: "100%",
      aspectRatio: 1,      // Forces a perfect square regardless of screen size
      resizeMode: "cover",
    },
    offerBadge: {
      position: "absolute",
      top: 8,
      left: 8,
      backgroundColor: "#6366F1",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 6,
    },
    offerBadgeText: {
      color: "#fff",
      fontSize: 11,
      fontWeight: "700",
    },
    offerTitle: {
      fontSize: 12,
      fontWeight: "600",
      color: isDark ? "#F8FAFC" : "#1E293B",
      padding: 12,
      paddingBottom: 8,
      height: 50,
    },
    offerPriceContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingBottom: 12,
    },
    offerPrice: {
      fontSize: 16,
      fontWeight: "700",
      color: "#0000",
    },
    offerOldPrice: {
      fontSize: 12,
      color: isDark ? "#64748B" : "#94A3B8",
      textDecorationLine: "line-through",
    },
    productsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      paddingHorizontal: 16,
      justifyContent: "space-between",
    },
    productCard: {
      width: (width - 40) / 2,
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      borderRadius: 12,
      overflow: "hidden",
      marginBottom: 16,
      ...Platform.select({
        ios: {
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 3,
        },
      }),
    },
    productImageContainer: {
      backgroundColor: isDark ? "#334155" : "#F8FAFC",
      padding: 12,
      height: 180,
      justifyContent: "center",
      alignItems: "center",
    },
    productImage: {
      width: "100%",
      height: "100%",
      resizeMode: "contain",
    },
    productTitle: {
      fontSize: 13,
      fontWeight: "600",
      color: isDark ? "#F8FAFC" : "#1E293B",
      padding: 12,
      paddingBottom: 8,
      height: 52,
    },
    productFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingBottom: 12,
    },
    productPrice: {
      fontSize: 16,
      fontWeight: "700",
      color: "#0000",
    },
    ratingContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      backgroundColor: isDark ? "#334155" : "#F1F5F9",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
    },
    ratingText: {
      fontSize: 12,
      fontWeight: "600",
      color: isDark ? "#CBD5E1" : "#475569",
    },
    bottomModal: {
      justifyContent: "flex-end",
      margin: 0,
    },
    modalContent: {
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      padding: 24,
      paddingBottom: Platform.OS === "ios" ? 40 : 24,
    },
    modalHandle: {
      width: 40,
      height: 4,
      backgroundColor: isDark ? "#475569" : "#CBD5E1",
      borderRadius: 2,
      alignSelf: "center",
      marginBottom: 20,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#0F172A",
      marginBottom: 8,
    },
    modalSubtitle: {
      fontSize: 14,
      color: isDark ? "#94A3B8" : "#64748B",
      marginBottom: 24,
    },
    addAddressCard: {
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDark ? "#334155" : "#F8FAFC",
      borderWidth: 2,
      borderColor: isDark ? "#475569" : "#E2E8F0",
      borderStyle: "dashed",
      borderRadius: 12,
      padding: 24,
      marginBottom: 24,
      gap: 12,
    },
    addAddressText: {
      fontSize: 14,
      fontWeight: "600",
      color: "#6366F1",
      textAlign: "center",
    },
    locationOptions: {
      gap: 12,
    },
    locationOption: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? "#334155" : "#F8FAFC",
      padding: 16,
      borderRadius: 12,
      gap: 12,
    },
    locationIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      justifyContent: "center",
      alignItems: "center",
    },
    locationOptionText: {
      flex: 1,
      fontSize: 15,
      fontWeight: "600",
      color: isDark ? "#F8FAFC" : "#1E293B",
    },
  });