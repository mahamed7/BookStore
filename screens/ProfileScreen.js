// ProfileScreen.js
// Activity 3: Logout — AsyncStorage.removeItem clears the saved name
// navigation.replace("Login") — user cannot press back into the app after logout

import { useState } from "react";
import {
  StyleSheet, Text, View, TouchableOpacity, Modal, ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CommonActions } from "@react-navigation/native";

export default function ProfileScreen({ route, navigation }) {
  // Receive studentName passed from LoginScreen via route.params
  const { studentName } = route.params;
  const [showAbout, setShowAbout] = useState(false);

  // Activity 3: handleLogout — removes saved name then replaces stack with Login
  const handleLogout = async () => {
    // AsyncStorage.removeItem clears the key — next launch will show Login again
    await AsyncStorage.removeItem("studentName");
    // When we press this button, we want to go back to the Login screen
    // CommonActions.reset clears the navigation stack — user cannot press back into the app
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: "Login" }] })
    );
  };

  return (
    <View style={styles.container}>

      {/* Card 1 — Welcome (white) */}
      <TouchableOpacity style={styles.card} activeOpacity={0.75}>
        <View style={styles.dot} />
        <View style={styles.cardText}>
          <Text style={styles.title}>Welcome, {studentName}</Text>
          <Text style={styles.sub}>Tap for details</Text>
        </View>
      </TouchableOpacity>

      {/* Card 2 — Logout (highlighted pink) */}
      <TouchableOpacity style={[styles.card, styles.cardHL]} activeOpacity={0.75} onPress={handleLogout}>
        <View style={[styles.dot, styles.dotHL]} />
        <View style={styles.cardText}>
          <Text style={[styles.title, styles.titleHL]}>Logout</Text>
          <Text style={[styles.sub, styles.subHL]}>Tap for details</Text>
        </View>
      </TouchableOpacity>

      {/* Card 3 — About (white) */}
      <TouchableOpacity style={styles.card} activeOpacity={0.75} onPress={() => setShowAbout(true)}>
        <View style={styles.dot} />
        <View style={styles.cardText}>
          <Text style={styles.title}>About this app</Text>
          <Text style={styles.sub}>Tap for details</Text>
        </View>
      </TouchableOpacity>

      {/* About Modal */}
      <Modal visible={showAbout} animationType="slide" transparent onRequestClose={() => setShowAbout(false)}>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.iconWrap}>
                <View style={styles.appIcon}><Text style={{ fontSize: 32 }}>📚</Text></View>
              </View>
              <Text style={styles.appName}>Bookstore</Text>
              <Text style={styles.appVersion}>Version 2.0.0</Text>
              <View style={styles.divider} />
              <View style={styles.row}><Text style={styles.rowLabel}>Course</Text><Text style={styles.rowVal}>Mobile App Programming I</Text></View>
              <View style={styles.divider} />
              <View style={styles.row}><Text style={styles.rowLabel}>Code</Text><Text style={styles.rowVal}>BSE 6325</Text></View>
              <View style={styles.divider} />
              <View style={styles.row}><Text style={styles.rowLabel}>University</Text><Text style={styles.rowVal}>Amoud University</Text></View>
              <View style={styles.divider} />
              <View style={styles.row}><Text style={styles.rowLabel}>Storage</Text><Text style={styles.rowVal}>AsyncStorage + SQLite</Text></View>
              <View style={styles.divider} />
              <View style={styles.row}><Text style={styles.rowLabel}>Built with</Text><Text style={styles.rowVal}>React Native + Expo</Text></View>
              <View style={styles.divider} />
              <Text style={styles.desc}>
                Guide #5 — Chapter 4: Permissions, State & Data Storage.{"\n"}
                Persists login with AsyncStorage. Books stored in SQLite with full Create, Read, Update, Delete (CRUD).
              </Text>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setShowAbout(false)}>
                <Text style={styles.closeBtnText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f7f7", padding: 10 },
  card: {
    backgroundColor: "#fff", borderRadius: 9, paddingVertical: 12, paddingHorizontal: 14,
    flexDirection: "row", alignItems: "center", marginBottom: 7,
    borderWidth: 0.5, borderColor: "#ebebeb", elevation: 1,
  },
  cardHL: { backgroundColor: "#fde8f0", borderColor: "#f5b8d0" },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: "#E91E63", marginRight: 11 },
  dotHL: { backgroundColor: "#c4175e" },
  cardText: { flex: 1 },
  title: { fontSize: 13, fontWeight: "600", color: "#222" },
  titleHL: { color: "#b0125a" },
  sub: { fontSize: 10, color: "#bbb", marginTop: 2 },
  subHL: { color: "#d4769a" },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
  sheet: { backgroundColor: "#fff", borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 24, maxHeight: "80%" },
  iconWrap: { alignItems: "center", marginBottom: 10 },
  appIcon: { width: 64, height: 64, borderRadius: 16, backgroundColor: "#fff0f6", alignItems: "center", justifyContent: "center" },
  appName: { textAlign: "center", fontSize: 20, fontWeight: "bold", color: "#111" },
  appVersion: { textAlign: "center", fontSize: 12, color: "#bbb", marginTop: 3, marginBottom: 18 },
  divider: { height: 1, backgroundColor: "#f0f0f0" },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10 },
  rowLabel: { fontSize: 13, color: "#999", flex: 1 },
  rowVal: { fontSize: 13, fontWeight: "600", color: "#222", flex: 2, textAlign: "right" },
  desc: { fontSize: 12, color: "#888", lineHeight: 20, textAlign: "center", marginTop: 14, marginBottom: 4 },
  closeBtn: { backgroundColor: "#E91E63", borderRadius: 10, paddingVertical: 13, alignItems: "center", marginTop: 18, marginBottom: 6 },
  closeBtnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
});
