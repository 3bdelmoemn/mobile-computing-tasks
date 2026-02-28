import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Task {
  id: string;
  text: string;
}

const COLORS = {
  gradientStart: "#003049",
  gradientEnd: "#003049",
  card: "#FCBF49",
  cardShadow: "#003049",
  inputBg: "rgba(234,226,183,0.15)",
  inputBorder: "rgba(234,226,183,0.35)",
  inputText: "#EAE2B7",
  placeholder: "rgba(234,226,183,0.5)",
  addBtn: "#F77F00",
  editBtn: "#F77F00",
  deleteBtn: "#D62828",
  saveBtn: "#F77F00",
  cancelBtn: "#003049",
  taskText: "#003049",
  headerText: "#EAE2B7",
  white: "#ffffff",
  overlay: "rgba(0,48,73,0.6)",
  modalBg: "#EAE2B7",
};

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editValue, setEditValue] = useState("");

  const handleAddTask = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: trimmed,
    };
    setTasks((prev) => [newTask, ...prev]);
    setInputValue("");
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEditOpen = (task: Task) => {
    setEditingTask(task);
    setEditValue(task.text);
    setEditModalVisible(true);
  };

  const handleEditSave = () => {
    if (!editingTask) return;
    const trimmed = editValue.trim();
    if (!trimmed) return;

    setTasks((prev) =>
      prev.map((t) => (t.id === editingTask.id ? { ...t, text: trimmed } : t))
    );
    setEditModalVisible(false);
    setEditingTask(null);
  };

  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientEnd]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.flex}>
          <Text style={styles.header}>My To-Do List</Text>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="What needs to be done?"
              placeholderTextColor={COLORS.placeholder}
              value={inputValue}
              onChangeText={setInputValue}
              onSubmitEditing={handleAddTask}
              returnKeyType="done"
            />
            <TouchableOpacity
              style={styles.addBtn}
              onPress={handleAddTask}
              activeOpacity={0.75}
            >
              <Text style={styles.addBtnText}>Add</Text>
            </TouchableOpacity>
          </View>

          {tasks.length > 0 && (
            <Text style={styles.counter}>
              {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
            </Text>
          )}

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
          >
            {tasks.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>📝</Text>
                <Text style={styles.emptyText}>No tasks yet</Text>
                <Text style={styles.emptySubText}>
                  Add your first task using the input above!
                </Text>
              </View>
            ) : (
              tasks.map((item) => (
                <View key={item.id} style={styles.card}>
                  <Text style={styles.taskText} numberOfLines={3}>
                    {item.text}
                  </Text>
                  <View style={styles.cardActions}>
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: COLORS.editBtn }]}
                      onPress={() => handleEditOpen(item)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.actionBtnText}>✎ Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: COLORS.deleteBtn }]}
                      onPress={() => handleDeleteTask(item.id)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.actionBtnText}>✕ Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </ScrollView>

          <Modal
            visible={editModalVisible}
            transparent
            animationType="fade"
            onRequestClose={() => setEditModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalCard}>
                <Text style={styles.modalTitle}>Edit Task</Text>

                <TextInput
                  style={styles.modalInput}
                  value={editValue}
                  onChangeText={setEditValue}
                  autoFocus
                  multiline
                />

                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[
                      styles.modalBtn,
                      { backgroundColor: COLORS.cancelBtn },
                    ]}
                    onPress={() => setEditModalVisible(false)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.modalBtnText}>Cancel</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.modalBtn,
                      { backgroundColor: COLORS.saveBtn },
                    ]}
                    onPress={handleEditSave}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.modalBtnText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.headerText,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 14,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.inputText,
  },
  addBtn: {
    backgroundColor: COLORS.addBtn,
    borderRadius: 14,
    paddingHorizontal: 22,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#003049",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  addBtnText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 16,
  },
  counter: {
    color: "rgba(234,226,183,0.7)",
    fontSize: 13,
    marginBottom: 8,
    marginLeft: 4,
  },
  scrollView: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 30,
    flexGrow: 1,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },
  taskText: {
    fontSize: 16,
    color: COLORS.taskText,
    lineHeight: 22,
    marginBottom: 12,
  },
  cardActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  actionBtn: {
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 14,
  },
  actionBtnText: {
    color: COLORS.white,
    fontWeight: "600",
    fontSize: 13,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#EAE2B7",
    marginBottom: 6,
  },
  emptySubText: {
    fontSize: 14,
    color: "rgba(234,226,183,0.6)",
    textAlign: "center",
    paddingHorizontal: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: COLORS.modalBg,
    borderRadius: 20,
    padding: 24,
    shadowColor: "#003049",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.taskText,
    marginBottom: 16,
    textAlign: "center",
  },
  modalInput: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FCBF49",
    padding: 14,
    fontSize: 16,
    color: COLORS.taskText,
    minHeight: 80,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },
  modalBtn: {
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  modalBtnText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 15,
  },
});
