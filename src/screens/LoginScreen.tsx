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
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/StackNavigator";
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from "react-native-vector-icons/FontAwesome";


type LoginNav = NativeStackNavigationProp<RootStackParamList, "Login">;

export default function BlinkMartLoginScreen() {
  const navigation = useNavigation<LoginNav>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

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
  };

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim() || emailError || passwordError) {
      return;
    }

    Keyboard.dismiss();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log("Signing in with", email, password);
      setIsLoading(false);
      navigation.navigate("Main");
    }, 2000);
  };

  const handleSocialLogin = (provider: string) => {
    Keyboard.dismiss();
    console.log(`Logging in with ${provider}`);
    // Implement social login logic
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

          {/* Login Card */}
          <View style={styles.card}>
            {/* Welcome Text */}
            <Text style={styles.welcomeTitle}>Welcome Back</Text>
            <Text style={styles.welcomeSubtitle}>
              Sign in to continue shopping
            </Text>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Text
                style={[
                  styles.label,
                  emailFocused && styles.labelFocused,
                  emailError && styles.labelError,
                ]}
              >
                Email or Phone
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
                  placeholder="Enter your email or phone"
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
                  placeholder="Enter your password"
                  placeholderTextColor={styles.placeholder.color}
                  value={password}
                  onChangeText={validatePassword}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoComplete="password"
                  returnKeyType="done"
                  onSubmitEditing={handleSignIn}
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

            {/* Forgot Password */}
            {/* Forgot Password */}
<TouchableOpacity
  onPress={() => {
    Keyboard.dismiss();
    navigation.navigate("Main"); // 👈 Navigates to Home/Main screen
  }}
  style={styles.forgotPasswordContainer}
>
  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
</TouchableOpacity>


            {/* Login Button */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                (!email.trim() ||
                  !password.trim() ||
                  emailError ||
                  passwordError ||
                  isLoading) &&
                  styles.loginButtonDisabled,
              ]}
              onPress={handleSignIn}
              disabled={
                !email.trim() ||
                !password.trim() ||
                !!emailError ||
                !!passwordError ||
                isLoading
              }
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.loginButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Login Buttons */}
            <View style={styles.socialButtonsContainer}>
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialLogin("Google")}
                activeOpacity={0.7}
              >
                <FontAwesome name="google" size={24} color="#4285F4" />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialLogin("Apple")}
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

            {/* Sign Up Link */}
            <View style={styles.signUpContainer}>
              <Text style={styles.signUpText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => {
                Keyboard.dismiss();
                navigation.navigate("Register");
              }}>
                <Text style={styles.signUpLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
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
    forgotPasswordContainer: {
      alignSelf: "flex-end",
      marginBottom: 24,
    },
    forgotPasswordText: {
      fontSize: 14,
      color: "#6366F1",
      fontWeight: "600",
    },
    loginButton: {
      backgroundColor: "#6366F1",
      height: 56,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 24,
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
    loginButtonDisabled: {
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
    loginButtonText: {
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
    signUpContainer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
    },
    signUpText: {
      fontSize: 14,
      color: isDark ? "#94A3B8" : "#64748B",
    },
    signUpLink: {
      fontSize: 14,
      color: "#6366F1",
      fontWeight: "700",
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