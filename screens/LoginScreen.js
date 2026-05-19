// LoginScreen.js
// Activity 2: Persisting the Student Name with AsyncStorage
// Activity 3: Auto-Skipping Login — useEffect reads saved name on mount

import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Notice we pass { navigation } as a prop — this allows us to move
export default function LoginScreen({ navigation }) {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  // Activity 3: useEffect with [] runs ONCE on mount — standard place to load saved data
  useEffect(() => {
    const checkSavedUser = async () => {
      // AsyncStorage.getItem returns the saved string — or null if nothing saved
      const saved = await AsyncStorage.getItem("studentName");
      if (saved) {
        // navigation.replace (NOT navigate) means user CANNOT press back to return to Login
        // This is the correct behaviour for an auto-login flow
        navigation.replace("Main", { studentName: saved });
      }
    };
    checkSavedUser();
  }, []);

  // Activity 2: handleLogin — saves name then navigates
  const handleLogin = async () => {
    if (!userName.trim()) {
      Alert.alert("Please enter your name first");
      return;
    }
    // AsyncStorage.setItem(key, value) writes a string under a key
    // The await keyword pauses until the save finishes
    // Without await, the app might navigate before the value is actually written
    await AsyncStorage.setItem("studentName", userName.trim());
    navigation.navigate("Main", { studentName: userName.trim() });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="light-content" backgroundColor="#E91E63" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bookstore</Text>
        <Text style={styles.headerSub}>Login</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#ccc"
          value={userName}
          onChangeText={(text) => setUserName(text)}
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#ccc"
          value={password}
          onChangeText={(text) => setPassword(text)}
          secureTextEntry
        />

        {/* When we press this button, we want to save the name and navigate to Main */}
        {/* We also pass studentName as a parameter to the next screen */}
        {/* We also save the name so we never need to ask again */}
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={handleLogin}>
          <Text style={styles.buttonText}>ENTER APP</Text>
        </TouchableOpacity>

        <Text style={styles.forgot}>Forgot password?</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#E91E63",
    paddingTop: 60,
    paddingBottom: 26,
    alignItems: "center",
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  headerSub: { color: "rgba(255,255,255,0.9)", fontSize: 12, marginTop: 2 },
  form: { flex: 1, paddingHorizontal: 36, paddingTop: 40, alignItems: "center" },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#f0d0de",
    borderRadius: 6,
    paddingVertical: 11,
    paddingHorizontal: 13,
    fontSize: 14,
    marginBottom: 12,
    backgroundColor: "#fde8f0",
    color: "#333",
  },
  button: {
    backgroundColor: "#E91E63",
    width: "100%",
    paddingVertical: 13,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 6,
    elevation: 2,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 13, letterSpacing: 2 },
  forgot: { marginTop: 16, color: "#bbb", fontSize: 12 },
});
