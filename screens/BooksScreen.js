// BooksScreen.js
// Activity 5 (adapted for Bookstore): SQLite CRUD — Create, Read, Update, Delete
// Uses helpers from ../database.js — same pattern as addNote/getAllNotes in the guide

import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
  FlatList,
} from "react-native";

// Import the four helpers from database.js (same as guide's addNote / getAllNotes)
import { addBook, getAllBooks, updateBook, deleteBook } from "../database";

export default function BooksScreen() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal visibility states
  const [selectedBook, setSelectedBook] = useState(null); // detail view
  const [showAddModal, setShowAddModal] = useState(false); // add new book
  const [editBook, setEditBook] = useState(null);          // edit existing book

  // Form fields (shared between Add and Edit modals)
  const [formTitle, setFormTitle] = useState("");
  const [formAuthor, setFormAuthor] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formPages, setFormPages] = useState("");

  // Activity 5: useEffect with [] — load books when screen first opens (same as guide's refreshNotes)
  useEffect(() => {
    refreshBooks();
  }, []);

  // READ — getAllBooks() from database.js, then update state to trigger re-render
  const refreshBooks = async () => {
    setLoading(true);
    const rows = await getAllBooks();
    setBooks(rows);
    setLoading(false);
  };

  // CREATE — addBook inserts into SQLite, then refreshBooks reloads the list
  // Same pattern as guide: await addNote(text); refreshNotes();
  const handleAdd = async () => {
    if (!formTitle.trim()) {
      Alert.alert("Error", "Title is required.");
      return;
    }
    await addBook(
      formTitle.trim(),
      formAuthor.trim(),
      formCategory.trim(),
      parseInt(formPages) || 0
    );
    clearForm();
    setShowAddModal(false);
    refreshBooks(); // reload the list — same as guide's refreshNotes()
  };

  // UPDATE — uses UPDATE ... SET ... WHERE id = ? (same db.runAsync pattern as INSERT)
  const handleUpdate = async () => {
    if (!formTitle.trim()) {
      Alert.alert("Error", "Title is required.");
      return;
    }
    await updateBook(
      editBook.id,
      formTitle.trim(),
      formAuthor.trim(),
      formCategory.trim(),
      parseInt(formPages) || 0
    );
    clearForm();
    setEditBook(null);
    refreshBooks(); // reload the list
  };

  // DELETE — uses DELETE FROM ... WHERE id = ? (same db.runAsync pattern as INSERT)
  const handleDelete = (id) => {
    Alert.alert("Delete Book", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteBook(id);
          setSelectedBook(null);
          refreshBooks(); // reload the list
        },
      },
    ]);
  };

  // Helper: fill the form fields when editing an existing book
  const openEdit = (book) => {
    setFormTitle(book.title);
    setFormAuthor(book.author || "");
    setFormCategory(book.category || "");
    setFormPages(book.pages ? String(book.pages) : "");
    setSelectedBook(null); // close detail modal first
    setEditBook(book);     // open edit modal
  };

  // Helper: clear form fields
  const clearForm = () => {
    setFormTitle("");
    setFormAuthor("");
    setFormCategory("");
    setFormPages("");
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#E91E63" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* Book list — FlatList same as guide's notes list */}
      <FlatList
        data={books}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={[styles.card, index === 3 && styles.cardHL]}
            activeOpacity={0.75}
            onPress={() => setSelectedBook(item)}
          >
            <View style={[styles.dot, index === 3 && styles.dotHL]} />
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, index === 3 && styles.cardTitleHL]}>
                {item.title}
              </Text>
              <Text style={[styles.cardSub, index === 3 && styles.cardSubHL]}>
                Tap for details
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No books yet — add your first one!</Text>
        }
      />

      {/* Add Book floating button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => { clearForm(); setShowAddModal(true); }}
      >
        <Text style={styles.fabText}>+ Add Book</Text>
      </TouchableOpacity>

      {/* ── DETAIL MODAL ── */}
      <Modal
        visible={!!selectedBook}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedBook(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            {selectedBook && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.sheetTitle}>{selectedBook.title}</Text>
                <Text style={styles.sheetCat}>{selectedBook.category}</Text>

                <View style={styles.row}>
                  <Text style={styles.rowLabel}>Author</Text>
                  <Text style={styles.rowVal}>{selectedBook.author}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.row}>
                  <Text style={styles.rowLabel}>Pages</Text>
                  <Text style={styles.rowVal}>{selectedBook.pages}</Text>
                </View>
                <View style={styles.divider} />

                {/* Edit and Delete buttons */}
                <View style={styles.actionRow}>
                  <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(selectedBook)}>
                    <Text style={styles.editBtnText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(selectedBook.id)}>
                    <Text style={styles.deleteBtnText}>Delete</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedBook(null)}>
                  <Text style={styles.closeBtnText}>Close</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* ── ADD MODAL ── */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Add New Book</Text>
            <TextInput style={styles.input} placeholder="Title *" placeholderTextColor="#ccc" value={formTitle} onChangeText={setFormTitle} />
            <TextInput style={styles.input} placeholder="Author" placeholderTextColor="#ccc" value={formAuthor} onChangeText={setFormAuthor} />
            <TextInput style={styles.input} placeholder="Category" placeholderTextColor="#ccc" value={formCategory} onChangeText={setFormCategory} />
            <TextInput style={styles.input} placeholder="Pages" placeholderTextColor="#ccc" value={formPages} onChangeText={setFormPages} keyboardType="numeric" />
            <TouchableOpacity style={styles.closeBtn} onPress={handleAdd}>
              <Text style={styles.closeBtnText}>Save Book</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => { clearForm(); setShowAddModal(false); }}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ── EDIT MODAL ── */}
      <Modal
        visible={!!editBook}
        animationType="slide"
        transparent
        onRequestClose={() => setEditBook(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Edit Book</Text>
            <TextInput style={styles.input} placeholder="Title *" placeholderTextColor="#ccc" value={formTitle} onChangeText={setFormTitle} />
            <TextInput style={styles.input} placeholder="Author" placeholderTextColor="#ccc" value={formAuthor} onChangeText={setFormAuthor} />
            <TextInput style={styles.input} placeholder="Category" placeholderTextColor="#ccc" value={formCategory} onChangeText={setFormCategory} />
            <TextInput style={styles.input} placeholder="Pages" placeholderTextColor="#ccc" value={formPages} onChangeText={setFormPages} keyboardType="numeric" />
            <TouchableOpacity style={styles.closeBtn} onPress={handleUpdate}>
              <Text style={styles.closeBtnText}>Update Book</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => { clearForm(); setEditBook(null); }}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f7f7" },
  loader: { flex: 1, alignItems: "center", justifyContent: "center" },
  list: { padding: 10, paddingBottom: 80 },
  empty: { textAlign: "center", color: "#aaa", marginTop: 40, fontSize: 13 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 9,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 7,
    borderWidth: 0.5,
    borderColor: "#ebebeb",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  cardHL: { backgroundColor: "#fde8f0", borderColor: "#f5b8d0" },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: "#E91E63", marginRight: 11 },
  dotHL: { backgroundColor: "#c4175e" },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 13, fontWeight: "600", color: "#222" },
  cardTitleHL: { color: "#b0125a" },
  cardSub: { fontSize: 10, color: "#bbb", marginTop: 2 },
  cardSubHL: { color: "#d4769a" },

  fab: {
    position: "absolute",
    bottom: 14,
    alignSelf: "center",
    backgroundColor: "#E91E63",
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 24,
    elevation: 4,
    shadowColor: "#E91E63",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },
  fabText: { color: "#fff", fontWeight: "bold", fontSize: 13 },

  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 24,
    maxHeight: "80%",
  },
  sheetTitle: { fontSize: 20, fontWeight: "bold", color: "#111", marginBottom: 12 },
  sheetCat: { fontSize: 12, color: "#E91E63", fontWeight: "600", marginBottom: 14 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10 },
  rowLabel: { fontSize: 13, color: "#999" },
  rowVal: { fontSize: 13, fontWeight: "600", color: "#222" },
  divider: { height: 1, backgroundColor: "#f0f0f0" },

  input: {
    borderWidth: 1,
    borderColor: "#f0d0de",
    borderRadius: 8,
    padding: 11,
    fontSize: 13,
    color: "#333",
    marginBottom: 10,
    backgroundColor: "#fde8f0",
  },
  actionRow: { flexDirection: "row", gap: 10, marginTop: 16, marginBottom: 4 },
  editBtn: {
    flex: 1,
    backgroundColor: "#fff0f6",
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#f5b8d0",
  },
  editBtnText: { color: "#E91E63", fontWeight: "600", fontSize: 13 },
  deleteBtn: {
    flex: 1,
    backgroundColor: "#fff0f0",
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ffb8b8",
  },
  deleteBtnText: { color: "#d9363e", fontWeight: "600", fontSize: 13 },
  closeBtn: {
    backgroundColor: "#E91E63",
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 10,
  },
  closeBtnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  cancelBtn: { borderRadius: 10, paddingVertical: 11, alignItems: "center", marginTop: 6 },
  cancelBtnText: { color: "#aaa", fontSize: 13 },
});
