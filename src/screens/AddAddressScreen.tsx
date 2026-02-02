import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  KeyboardAvoidingView,
  useColorScheme,
  StatusBar,
  Pressable,
} from "react-native";
import Entypo from "react-native-vector-icons/Entypo";
import { useNavigation } from "@react-navigation/native";

const AddAddressScreen: React.FC = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const navigation = useNavigation();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [pincode, setPincode] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const [fullNameFocused, setFullNameFocused] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [pincodeFocused, setPincodeFocused] = useState(false);
  const [addressLine1Focused, setAddressLine1Focused] = useState(false);
  const [addressLine2Focused, setAddressLine2Focused] = useState(false);
  const [cityFocused, setCityFocused] = useState(false);
  const [stateFocused, setStateFocused] = useState(false);

  const fullNameRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);
  const pincodeRef = useRef<TextInput>(null);
  const cityRef = useRef<TextInput>(null);
  const stateRef = useRef<TextInput>(null);
  const addressLine1Ref = useRef<TextInput>(null);
  const addressLine2Ref = useRef<TextInput>(null);

  const isFormValid = 
    fullName.trim() && 
    phone.trim() && 
    pincode.trim() && 
    addressLine1.trim() && 
    city.trim() && 
    state.trim();

  const handleSaveAddress = () => {
    if (isFormValid) {
      console.log("Address saved:", {
        fullName,
        phone,
        pincode,
        addressLine1,
        addressLine2,
        city,
        state,
      });
      // Navigate back or show success
      navigation.goBack();
    }
  };

  const styles = createStyles(isDark);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={styles.header.backgroundColor}
      />

      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Entypo name="chevron-left" size={24} color={isDark ? "#F8FAFC" : "#1E293B"} />
        </Pressable>
        <Text style={styles.headerTitle}>Add New Address</Text>
        <View style={styles.headerRight} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        enabled
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Info Card */}
          <View style={styles.infoCard}>
            <View style={styles.infoIconContainer}>
              <Entypo name="info" size={20} color="#6366F1" />
            </View>
            <Text style={styles.infoText}>
              Please provide accurate details for smooth delivery
            </Text>
          </View>

          {/* Country Section */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Location Information</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Country / Region</Text>
              <View style={styles.dropdown}>
                <Entypo name="globe" size={18} color="#6366F1" />
                <Text style={styles.dropdownText}>India</Text>
                <Entypo name="chevron-down" size={18} color={isDark ? "#94A3B8" : "#64748B"} />
              </View>
            </View>

            {/* Pincode */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Pincode *</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => pincodeRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  pincodeFocused && styles.inputWrapperFocused,
                ]}
              >
                <Entypo
                  name="location"
                  size={20}
                  color={pincodeFocused ? "#6366F1" : (isDark ? "#64748B" : "#94A3B8")}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={pincodeRef}
                  style={styles.input}
                  placeholder="6 digits PIN code"
                  placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
                  keyboardType="number-pad"
                  maxLength={6}
                  value={pincode}
                  onChangeText={setPincode}
                  onFocus={() => setPincodeFocused(true)}
                  onBlur={() => setPincodeFocused(false)}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => cityRef.current?.focus()}
                />
              </TouchableOpacity>
            </View>

            {/* City */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Town / City *</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => cityRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  cityFocused && styles.inputWrapperFocused,
                ]}
              >
                <Entypo
                  name="home"
                  size={20}
                  color={cityFocused ? "#6366F1" : (isDark ? "#64748B" : "#94A3B8")}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={cityRef}
                  style={styles.input}
                  placeholder="Enter your city"
                  placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
                  value={city}
                  onChangeText={setCity}
                  onFocus={() => setCityFocused(true)}
                  onBlur={() => setCityFocused(false)}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => stateRef.current?.focus()}
                />
              </TouchableOpacity>
            </View>

            {/* State */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>State *</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => stateRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  stateFocused && styles.inputWrapperFocused,
                ]}
              >
                <Entypo
                  name="map"
                  size={20}
                  color={stateFocused ? "#6366F1" : (isDark ? "#64748B" : "#94A3B8")}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={stateRef}
                  style={styles.input}
                  placeholder="Enter your state"
                  placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
                  value={state}
                  onChangeText={setState}
                  onFocus={() => setStateFocused(true)}
                  onBlur={() => setStateFocused(false)}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => fullNameRef.current?.focus()}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Contact Details Section */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Contact Details</Text>

            {/* Full Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Full Name *</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => fullNameRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  fullNameFocused && styles.inputWrapperFocused,
                ]}
              >
                <Entypo
                  name="user"
                  size={20}
                  color={fullNameFocused ? "#6366F1" : (isDark ? "#64748B" : "#94A3B8")}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={fullNameRef}
                  style={styles.input}
                  placeholder="First and last name"
                  placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
                  value={fullName}
                  onChangeText={setFullName}
                  onFocus={() => setFullNameFocused(true)}
                  onBlur={() => setFullNameFocused(false)}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => phoneRef.current?.focus()}
                />
              </TouchableOpacity>
            </View>

            {/* Phone */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Mobile Number *</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => phoneRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  phoneFocused && styles.inputWrapperFocused,
                ]}
              >
                <Entypo
                  name="mobile"
                  size={20}
                  color={phoneFocused ? "#6366F1" : (isDark ? "#64748B" : "#94A3B8")}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={phoneRef}
                  style={styles.input}
                  placeholder="10-digit mobile number"
                  placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
                  keyboardType="phone-pad"
                  maxLength={10}
                  value={phone}
                  onChangeText={setPhone}
                  onFocus={() => setPhoneFocused(true)}
                  onBlur={() => setPhoneFocused(false)}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => addressLine1Ref.current?.focus()}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Address Details Section */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Address Details</Text>

            {/* Address Line 1 */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Flat, House no., Building *</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => addressLine1Ref.current?.focus()}
                style={[
                  styles.inputWrapper,
                  addressLine1Focused && styles.inputWrapperFocused,
                ]}
              >
                <Entypo
                  name="home"
                  size={20}
                  color={addressLine1Focused ? "#6366F1" : (isDark ? "#64748B" : "#94A3B8")}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={addressLine1Ref}
                  style={styles.input}
                  placeholder="Street address"
                  placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
                  value={addressLine1}
                  onChangeText={setAddressLine1}
                  onFocus={() => setAddressLine1Focused(true)}
                  onBlur={() => setAddressLine1Focused(false)}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => addressLine2Ref.current?.focus()}
                />
              </TouchableOpacity>
            </View>

            {/* Address Line 2 */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Area, Street, Sector, Village</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => addressLine2Ref.current?.focus()}
                style={[
                  styles.inputWrapper,
                  addressLine2Focused && styles.inputWrapperFocused,
                ]}
              >
                <Entypo
                  name="location"
                  size={20}
                  color={addressLine2Focused ? "#6366F1" : (isDark ? "#64748B" : "#94A3B8")}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={addressLine2Ref}
                  style={styles.input}
                  placeholder="Area (Optional)"
                  placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
                  value={addressLine2}
                  onChangeText={setAddressLine2}
                  onFocus={() => setAddressLine2Focused(true)}
                  onBlur={() => setAddressLine2Focused(false)}
                  returnKeyType="done"
                  blurOnSubmit={false}
                  onSubmitEditing={handleSaveAddress}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.saveButton,
            !isFormValid && styles.saveButtonDisabled,
          ]}
          onPress={handleSaveAddress}
          disabled={!isFormValid}
          activeOpacity={0.8}
        >
          <Entypo name="check" size={20} color="#fff" />
          <Text style={styles.saveButtonText}>Save Address</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const createStyles = (isDark: boolean) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: isDark ? "#0F172A" : "#F8FAFC",
    },

    // Header
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingTop: Platform.OS === "android" ? 45 : 10,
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
    backButton: {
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
      textAlign: "center",
      marginHorizontal: 12,
    },
    headerRight: {
      width: 40,
    },

    // Scroll Content
    scrollContent: {
      paddingBottom: 20,
    },

    // Info Card
    infoCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? "#1E293B" : "#EEF2FF",
      margin: 16,
      marginBottom: 8,
      padding: 16,
      borderRadius: 12,
      gap: 12,
      borderLeftWidth: 4,
      borderLeftColor: "#6366F1",
    },
    infoIconContainer: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: isDark ? "#334155" : "#DBEAFE",
      justifyContent: "center",
      alignItems: "center",
    },
    infoText: {
      flex: 1,
      fontSize: 13,
      color: isDark ? "#CBD5E1" : "#475569",
      lineHeight: 18,
    },

    // Card
    card: {
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      marginHorizontal: 16,
      marginBottom: 16,
      padding: 20,
      borderRadius: 16,
      ...Platform.select({
        ios: {
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#1E293B",
      marginBottom: 16,
    },

    // Input Container
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 14,
      fontWeight: "600",
      color: isDark ? "#CBD5E1" : "#475569",
      marginBottom: 8,
    },
    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? "#334155" : "#F1F5F9",
      borderRadius: 12,
      paddingHorizontal: 16,
      height: 56,
      borderWidth: 2,
      borderColor: "transparent",
    },
    inputWrapperFocused: {
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      borderColor: "#6366F1",
      ...Platform.select({
        ios: {
          shadowColor: "#6366F1",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.2,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    inputIcon: {
      marginRight: 12,
    },
    input: {
      flex: 1,
      fontSize: 15,
      color: isDark ? "#F8FAFC" : "#0F172A",
      fontWeight: "500",
    },

    // Dropdown
    dropdown: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? "#334155" : "#F1F5F9",
      borderRadius: 12,
      paddingHorizontal: 16,
      height: 56,
      gap: 12,
    },
    dropdownText: {
      flex: 1,
      fontSize: 15,
      color: isDark ? "#F8FAFC" : "#0F172A",
      fontWeight: "500",
    },

    // Bottom Bar
    bottomBar: {
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: Platform.OS === "ios" ? 28 : 12,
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
    saveButton: {
      flexDirection: "row",
      backgroundColor: "#6366F1",
      height: 56,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      gap: 8,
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
    saveButtonDisabled: {
      backgroundColor: isDark ? "#475569" : "#CBD5E1",
      ...Platform.select({
        ios: {
          shadowOpacity: 0,
        },
        android: {
          elevation: 0,
        },
      }),
    },
    saveButtonText: {
      fontSize: 16,
      fontWeight: "700",
      color: "#FFFFFF",
    },
  });

export default AddAddressScreen;