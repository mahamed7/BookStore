// App.js
// Activity 3: Auto-Skipping Login on Return Visits
// useEffect checks AsyncStorage on launch — if studentName exists, skip Login

import { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import LoginScreen from "./screens/LoginScreen";
import BooksScreen from "./screens/BooksScreen";
import SalesScreen from "./screens/SalesScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Circle letter icon for the tab bar (B / S / P)
function TabIcon({ label, focused }) {
  return (
    <View style={[styles.iconCircle, focused && styles.iconCircleActive]}>
      <Text style={[styles.iconLetter, focused && styles.iconLetterActive]}>
        {label[0]}
      </Text>
    </View>
  );
}

// Bottom Tab Navigator — receives studentName from Stack params
function MainTabs({ route }) {
  const { studentName } = route.params;
  return (
    <Tab.Navigator
      screenOptions={({ route: tabRoute }) => ({
        tabBarIcon: ({ focused }) => (
          <TabIcon label={tabRoute.name} focused={focused} />
        ),
        tabBarActiveTintColor: "#E91E63",
        tabBarInactiveTintColor: "#aaa",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopColor: "#e5e5e5",
          borderTopWidth: 0.5,
          height: 58,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        headerStyle: { backgroundColor: "#E91E63" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold", fontSize: 17 },
      })}
    >
      <Tab.Screen name="Books" component={BooksScreen} options={{ headerTitle: "Books" }} />
      <Tab.Screen name="Sales" component={SalesScreen} options={{ headerTitle: "Sales" }} />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={{ studentName }}
        options={{ headerTitle: "Profile" }}
      />
    </Tab.Navigator>
  );
}

// Root App
export default function App() {
  const [checking, setChecking] = useState(true);
  const [savedUser, setSavedUser] = useState(null);

  // Activity 3 — read saved name on mount (runs once, empty [] dependency)
  useEffect(() => {
    const checkSavedUser = async () => {
      // AsyncStorage.getItem returns the saved string — or null if nothing was saved
      const saved = await AsyncStorage.getItem("studentName");
      if (saved) {
        // We already know who you are — skip straight to Main
        setSavedUser(saved);
      }
      setChecking(false);
    };
    checkSavedUser();
  }, []);

  // Show a loading spinner while AsyncStorage is being read
  if (checking) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#E91E63" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        // If savedUser exists → start at Main and skip Login
        initialRouteName={savedUser ? "Main" : "Login"}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Main"
          component={MainTabs}
          // Inject the saved name as params when skipping Login
          initialParams={savedUser ? { studentName: savedUser } : undefined}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  iconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: "#bbb",
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircleActive: { borderColor: "#E91E63" },
  iconLetter: { fontSize: 12, fontWeight: "bold", color: "#bbb" },
  iconLetterActive: { color: "#E91E63" },
});
