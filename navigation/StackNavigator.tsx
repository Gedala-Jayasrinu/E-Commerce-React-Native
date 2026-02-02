import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../src/screens/LoginScreen";
import RegisterScreen from "../src/screens/RegisterScreen";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from "../src/screens/HomeScreen";
import Entypo from 'react-native-vector-icons/Entypo';
import ProductDetailsScreen from "../src/screens/ProductDetailsScreen";
import AddAddressScreen from "../src/screens/AddAddressScreen";
import CartScreen from "../src/screens/CartScreen";
import { useColorScheme } from "react-native";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Main: undefined;
  Cart: undefined;
  ProductDetails: {
    item: any;
  };
  Address: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function BottomTabs() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        // 🌈 Active & inactive colors
        tabBarActiveTintColor: "#6366F1",
        tabBarInactiveTintColor: isDark ? "#94A3B8" : "#8E8E93",

        // 🎨 Tab bar style
        tabBarStyle: {
          backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
          borderTopWidth: 0,
          elevation: 8,
          height: 60,
          shadowColor: isDark ? "#000" : "#94A3B8",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },

        // 🏷 Label styling
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          paddingBottom: 4,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="home" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="user" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          tabBarLabel: "Cart",
          tabBarIcon: ({ color, size }) => (
            <Entypo name="shopping-cart" size={size} color={color} />
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('Cart' as never);
          },
        })}
      />
    </Tab.Navigator>
  );
}


export default function StackNavigator() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        contentStyle: { 
          backgroundColor: isDark ? "#0F172A" : "#F8FAFC" 
        }
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Main" component={BottomTabs} />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ headerShown: false, title: "Product Details" }}
      />
      <Stack.Screen 
        name="Address"
        component={AddAddressScreen}
      />
      <Stack.Screen 
        name="Cart"
        component={CartScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}