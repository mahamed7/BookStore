// SalesScreen.js
import { useState } from "react";
import {
  StyleSheet, Text, View, TouchableOpacity, Modal, ScrollView,
} from "react-native";

const SALES = [
  {
    id: "1", title: "Today 8 books", period: "Today", total: 8, revenue: "$64.00",
    breakdown: [
      { book: "Quran", qty: 3 }, { book: "Algorithms", qty: 2 },
      { book: "Biology", qty: 2 }, { book: "Stories", qty: 1 },
    ],
  },
  {
    id: "2", title: "Week 41 books", period: "This Week", total: 41, revenue: "$328.00",
    highlight: true,
    breakdown: [
      { book: "Quran", qty: 12 }, { book: "Tafsir", qty: 14 },
      { book: "Algorithms", qty: 7 }, { book: "Biology", qty: 5 }, { book: "Stories", qty: 3 },
    ],
  },
];

export default function SalesScreen() {
  const [selectedSale, setSelectedSale] = useState(null);

  return (
    <View style={styles.container}>
      {SALES.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={[styles.card, item.highlight && styles.cardHL]}
          activeOpacity={0.75}
          onPress={() => setSelectedSale(item)}
        >
          <View style={[styles.dot, item.highlight && styles.dotHL]} />
          <View style={styles.cardText}>
            <Text style={[styles.title, item.highlight && styles.titleHL]}>{item.title}</Text>
            <Text style={[styles.sub, item.highlight && styles.subHL]}>Tap for details</Text>
          </View>
        </TouchableOpacity>
      ))}

      <Modal visible={!!selectedSale} animationType="slide" transparent onRequestClose={() => setSelectedSale(null)}>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            {selectedSale && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.sheetTitle}>{selectedSale.period} Sales</Text>
                <View style={styles.summaryRow}>
                  <View style={styles.summaryCard}>
                    <Text style={styles.summaryNum}>{selectedSale.total}</Text>
                    <Text style={styles.summaryLabel}>Books Sold</Text>
                  </View>
                  <View style={styles.summaryCard}>
                    <Text style={styles.summaryNum}>{selectedSale.revenue}</Text>
                    <Text style={styles.summaryLabel}>Revenue</Text>
                  </View>
                </View>
                <Text style={styles.bdTitle}>BREAKDOWN</Text>
                {selectedSale.breakdown.map((b, i) => (
                  <View key={i}>
                    <View style={styles.bdRow}>
                      <Text style={styles.bdBook}>{b.book}</Text>
                      <View style={styles.badge}><Text style={styles.badgeText}>{b.qty} sold</Text></View>
                    </View>
                    {i < selectedSale.breakdown.length - 1 && <View style={styles.divider} />}
                  </View>
                ))}
                <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedSale(null)}>
                  <Text style={styles.closeBtnText}>Close</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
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
  sheet: { backgroundColor: "#fff", borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 24, maxHeight: "70%" },
  sheetTitle: { fontSize: 20, fontWeight: "bold", color: "#111", marginBottom: 18 },
  summaryRow: { flexDirection: "row", gap: 12, marginBottom: 20 },
  summaryCard: { flex: 1, backgroundColor: "#fff0f6", borderRadius: 12, padding: 16, alignItems: "center" },
  summaryNum: { fontSize: 20, fontWeight: "bold", color: "#E91E63" },
  summaryLabel: { fontSize: 11, color: "#999", marginTop: 4 },
  bdTitle: { fontSize: 11, color: "#bbb", fontWeight: "600", letterSpacing: 1, marginBottom: 8 },
  bdRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 9 },
  bdBook: { fontSize: 14, color: "#222", fontWeight: "500" },
  badge: { backgroundColor: "#fff0f6", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { color: "#E91E63", fontSize: 12, fontWeight: "600" },
  divider: { height: 1, backgroundColor: "#f0f0f0" },
  closeBtn: { backgroundColor: "#E91E63", borderRadius: 10, paddingVertical: 13, alignItems: "center", marginTop: 22, marginBottom: 6 },
  closeBtnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
});
