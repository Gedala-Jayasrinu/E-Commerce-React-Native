import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  useColorScheme,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/StackNavigator";
import Entypo from 'react-native-vector-icons/Entypo';
import axios from 'axios';

type RegisterNav = NativeStackNavigationProp<RootStackParamList, "Register">;

export default function BlinkMartRegisterScreen() {
  const navigation = useNavigation<RegisterNav>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);
  
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const nameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmPasswordRef = useRef<TextInput>(null);

  const validateName = (text: string) => {
    if (!text) {
      setNameError("");
    } else if (text.length < 2) {
      setNameError("Name must be at least 2 characters");
    } else {
      setNameError("");
    }
    setName(text);
  };

  const validateEmail = (text: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!text) {
      setEmailError("");
    } else if (!emailRegex.test(text)) {
      setEmailError("Please enter a valid email");
    } else {
      setEmailError("");
    }
    setEmail(text);
  };

  const validatePassword = (text: string) => {
    if (!text) {
      setPasswordError("");
    } else if (text.length < 6) {
      setPasswordError("Password must be at least 6 characters");
    } else {
      setPasswordError("");
    }
    setPassword(text);
    
    // Also validate confirm password if it has a value
    if (confirmPassword && text !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
    } else if (confirmPassword) {
      setConfirmPasswordError("");
    }
  };

  const validateConfirmPassword = (text: string) => {
    if (!text) {
      setConfirmPasswordError("");
    } else if (text !== password) {
      setConfirmPasswordError("Passwords do not match");
    } else {
      setConfirmPasswordError("");
    }
    setConfirmPassword(text);
  };

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim() || 
        nameError || emailError || passwordError || confirmPasswordError) {
      return;
    }

    Keyboard.dismiss();
    setIsLoading(true);

    const user = {
      name: name,
      email: email,
      password: password
    };

    try {
      const response = await axios.post("http://localhost:8000/register", user);
      console.log(response);
      Alert.alert("Registration Successful", "You have registered successfully");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setIsLoading(false);
      
      // Navigate to login after successful registration
      setTimeout(() => {
        navigation.navigate("Login");
      }, 500);
    } catch (error) {
      Alert.alert("Registration Error", "An error occurred during registration");
      console.log("Registration failed", error);
      setIsLoading(false);
    }
  };

  const handleSocialRegister = (provider: string) => {
    Keyboard.dismiss();
    console.log(`Registering with ${provider}`);
    // Implement social registration logic
  };

  const styles = createStyles(isDark);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
      enabled
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Entypo
                name="flash"
                size={40}
                color="#fff"
              />
            </View>
            <Text style={styles.logoText}>BlinkMart</Text>
          </View>

          {/* Register Card */}
          <View style={styles.card}>
            {/* Welcome Text */}
            <Text style={styles.welcomeTitle}>Create Account</Text>
            <Text style={styles.welcomeSubtitle}>
              Sign up to start shopping
            </Text>

            {/* Name Input */}
            <View style={styles.inputContainer}>
              <Text
                style={[
                  styles.label,
                  nameFocused && styles.labelFocused,
                  nameError && styles.labelError,
                ]}
              >
                Full Name
              </Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => nameRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  nameFocused && styles.inputWrapperFocused,
                  nameError && styles.inputWrapperError,
                ]}
              >
                <Entypo
                  name="user"
                  size={20}
                  color={
                    nameError
                      ? "#EF4444"
                      : nameFocused
                      ? styles.accent.color
                      : styles.iconColor.color
                  }
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={nameRef}
                  style={styles.input}
                  placeholder="Enter your full name"
                  placeholderTextColor={styles.placeholder.color}
                  value={name}
                  onChangeText={validateName}
                  onFocus={() => setNameFocused(true)}
                  onBlur={() => setNameFocused(false)}
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
                />
                {name.length > 0 && !nameError && (
                  <Entypo
                    name="check"
                    size={20}
                    color="#10B981"
                  />
                )}
              </TouchableOpacity>
              {nameError ? (
                <Text style={styles.errorText}>{nameError}</Text>
              ) : null}
            </View>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Text
                style={[
                  styles.label,
                  emailFocused && styles.labelFocused,
                  emailError && styles.labelError,
                ]}
              >
                Email
              </Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => emailRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  emailFocused && styles.inputWrapperFocused,
                  emailError && styles.inputWrapperError,
                ]}
              >
                <Entypo
                  name="mail"
                  size={20}
                  color={
                    emailError
                      ? "#EF4444"
                      : emailFocused
                      ? styles.accent.color
                      : styles.iconColor.color
                  }
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={emailRef}
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor={styles.placeholder.color}
                  value={email}
                  onChangeText={validateEmail}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                />
                {email.length > 0 && !emailError && (
                  <Entypo
                    name="check"
                    size={20}
                    color="#10B981"
                  />
                )}
              </TouchableOpacity>
              {emailError ? (
                <Text style={styles.errorText}>{emailError}</Text>
              ) : null}
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Text
                style={[
                  styles.label,
                  passwordFocused && styles.labelFocused,
                  passwordError && styles.labelError,
                ]}
              >
                Password
              </Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => passwordRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  passwordFocused && styles.inputWrapperFocused,
                  passwordError && styles.inputWrapperError,
                ]}
              >
                <Entypo
                  name="lock"
                  size={20}
                  color={
                    passwordError
                      ? "#EF4444"
                      : passwordFocused
                      ? styles.accent.color
                      : styles.iconColor.color
                  }
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={passwordRef}
                  style={styles.input}
                  placeholder="Create a password"
                  placeholderTextColor={styles.placeholder.color}
                  value={password}
                  onChangeText={validatePassword}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoComplete="password"
                  returnKeyType="next"
                  onSubmitEditing={() => confirmPasswordRef.current?.focus()}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Entypo
                    name={showPassword ? "eye" : "eye-with-line"}
                    size={20}
                    color={styles.iconColor.color}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
              {passwordError ? (
                <Text style={styles.errorText}>{passwordError}</Text>
              ) : null}
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputContainer}>
              <Text
                style={[
                  styles.label,
                  confirmPasswordFocused && styles.labelFocused,
                  confirmPasswordError && styles.labelError,
                ]}
              >
                Confirm Password
              </Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => confirmPasswordRef.current?.focus()}
                style={[
                  styles.inputWrapper,
                  confirmPasswordFocused && styles.inputWrapperFocused,
                  confirmPasswordError && styles.inputWrapperError,
                ]}
              >
                <Entypo
                  name="lock"
                  size={20}
                  color={
                    confirmPasswordError
                      ? "#EF4444"
                      : confirmPasswordFocused
                      ? styles.accent.color
                      : styles.iconColor.color
                  }
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={confirmPasswordRef}
                  style={styles.input}
                  placeholder="Confirm your password"
                  placeholderTextColor={styles.placeholder.color}
                  value={confirmPassword}
                  onChangeText={validateConfirmPassword}
                  onFocus={() => setConfirmPasswordFocused(true)}
                  onBlur={() => setConfirmPasswordFocused(false)}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  returnKeyType="done"
                  onSubmitEditing={handleRegister}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Entypo
                    name={showConfirmPassword ? "eye" : "eye-with-line"}
                    size={20}
                    color={styles.iconColor.color}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
              {confirmPasswordError ? (
                <Text style={styles.errorText}>{confirmPasswordError}</Text>
              ) : null}
            </View>

            {/* Register Button */}
            <TouchableOpacity
              style={[
                styles.registerButton,
                (!name.trim() ||
                  !email.trim() ||
                  !password.trim() ||
                  !confirmPassword.trim() ||
                  nameError ||
                  emailError ||
                  passwordError ||
                  confirmPasswordError ||
                  isLoading) &&
                  styles.registerButtonDisabled,
              ]}
              onPress={handleRegister}
              disabled={
                !name.trim() ||
                !email.trim() ||
                !password.trim() ||
                !confirmPassword.trim() ||
                !!nameError ||
                !!emailError ||
                !!passwordError ||
                !!confirmPasswordError ||
                isLoading
              }
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.registerButtonText}>Create Account</Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR sign up with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Register Buttons */}
            <View style={styles.socialButtonsContainer}>
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialRegister("Google")}
                activeOpacity={0.7}
              >
                <Entypo name="google-" size={24} color="#DB4437" />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialRegister("Apple")}
                activeOpacity={0.7}
              >
                <Entypo
                  name="app-store"
                  size={24}
                  color={isDark ? "#fff" : "#000"}
                />
                <Text style={styles.socialButtonText}>Apple</Text>
              </TouchableOpacity>
            </View>

            {/* Sign In Link */}
            <View style={styles.signInContainer}>
              <Text style={styles.signInText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => {
                Keyboard.dismiss();
                navigation.navigate("Login");
              }}>
                <Text style={styles.signInLink}>Sign In</Text>
              </TouchableOpacity>
            </View>

            {/* Terms and Privacy */}
            <Text style={styles.termsText}>
              By creating an account, you agree to our{" "}
              <Text style={styles.termsLink}>Terms of Service</Text> and{" "}
              <Text style={styles.termsLink}>Privacy Policy</Text>
            </Text>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const createStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#0F172A" : "#F8FAFC",
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: 24,
      paddingTop: Platform.OS === "ios" ? 60 : 40,
    },
    logoContainer: {
      alignItems: "center",
      marginBottom: 40,
    },
    logoCircle: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: "#6366F1",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 16,
      ...Platform.select({
        ios: {
          shadowColor: "#6366F1",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 16,
        },
        android: {
          elevation: 8,
        },
      }),
    },
    logoText: {
      fontSize: 32,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#1E293B",
      letterSpacing: -0.5,
    },
    card: {
      backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
      borderRadius: 24,
      padding: 24,
      ...Platform.select({
        ios: {
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: isDark ? 0.3 : 0.1,
          shadowRadius: 20,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    welcomeTitle: {
      fontSize: 28,
      fontWeight: "700",
      color: isDark ? "#F8FAFC" : "#0F172A",
      marginBottom: 8,
      letterSpacing: -0.5,
    },
    welcomeSubtitle: {
      fontSize: 15,
      color: isDark ? "#94A3B8" : "#64748B",
      marginBottom: 32,
    },
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 14,
      fontWeight: "600",
      color: isDark ? "#CBD5E1" : "#475569",
      marginBottom: 8,
      letterSpacing: 0.2,
    },
    labelFocused: {
      color: "#6366F1",
    },
    labelError: {
      color: "#EF4444",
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
    inputWrapperError: {
      borderColor: "#EF4444",
    },
    inputIcon: {
      marginRight: 12,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: isDark ? "#F8FAFC" : "#0F172A",
      fontWeight: "500",
    },
    errorText: {
      fontSize: 13,
      color: "#EF4444",
      marginTop: 6,
      marginLeft: 4,
    },
    registerButton: {
      backgroundColor: "#6366F1",
      height: 56,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 24,
      marginTop: 8,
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
    registerButtonDisabled: {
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
    registerButtonText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "700",
      letterSpacing: 0.5,
    },
    dividerContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 24,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: isDark ? "#334155" : "#E2E8F0",
    },
    dividerText: {
      fontSize: 13,
      color: isDark ? "#64748B" : "#94A3B8",
      marginHorizontal: 16,
      fontWeight: "500",
    },
    socialButtonsContainer: {
      flexDirection: "row",
      gap: 12,
      marginBottom: 24,
    },
    socialButton: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDark ? "#334155" : "#F8FAFC",
      height: 56,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: isDark ? "#475569" : "#E2E8F0",
      gap: 8,
    },
    socialButtonText: {
      fontSize: 15,
      fontWeight: "600",
      color: isDark ? "#F8FAFC" : "#1E293B",
    },
    signInContainer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 16,
    },
    signInText: {
      fontSize: 14,
      color: isDark ? "#94A3B8" : "#64748B",
    },
    signInLink: {
      fontSize: 14,
      color: "#6366F1",
      fontWeight: "700",
    },
    termsText: {
      fontSize: 12,
      color: isDark ? "#64748B" : "#94A3B8",
      textAlign: "center",
      lineHeight: 18,
    },
    termsLink: {
      color: "#6366F1",
      fontWeight: "600",
    },
    accent: {
      color: "#6366F1",
    },
    iconColor: {
      color: isDark ? "#64748B" : "#94A3B8",
    },
    placeholder: {
      color: isDark ? "#64748B" : "#94A3B8",
    },
  });