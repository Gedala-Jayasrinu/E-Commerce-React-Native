import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import StackNavigator from "./navigation/StackNavigator";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { ModalPortal } from "react-native-modals";



export default function App() {
  return (
    <Provider store={store}>
    <NavigationContainer>
      <StackNavigator />
      <ModalPortal/>
    </NavigationContainer>
    </Provider>
  );
}
