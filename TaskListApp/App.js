import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StatusBar
} from "react-native";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");


  const addTask = () => {
    const trimmedText = taskText.trim();
    if (trimmedText === "") {
      Alert.alert("Empty Task", "Please enter a task description.");
      return;
    }
    const newTask = {
      id: Date.now().toString(),
      text: trimmedText,
      done: false,
    };
    setTasks([...tasks, newTask]);
    setTaskText("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };


  const deleteTask = (id) => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: () => setTasks(tasks.filter((task) => task.id !== id))
        }
      ]
    );
  };


  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      {}
      <TouchableOpacity 
        onPress={() => toggleTask(item.id)}
        style={styles.checkboxContainer}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={styles.checkbox}>
          {item.done ? "☑" : "☐"}
        </Text>
      </TouchableOpacity>
      
      {}
      <TouchableOpacity 
        onPress={() => toggleTask(item.id)} 
        style={styles.taskTextContainer}
      >
        <Text style={[styles.taskText, item.done && styles.taskTextDone]}>
          {item.text}
        </Text>
      </TouchableOpacity>
      
      {}
      <TouchableOpacity 
        onPress={() => deleteTask(item.id)}
        style={styles.deleteButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={styles.deleteIcon}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="dark-content" />
      
      {}
      <View style={styles.header}>
        <Text style={styles.title}> Task Tracker</Text>
      </View>

      {}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task"
          placeholderTextColor="#999"
          value={taskText}
          onChangeText={setTaskText}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {}
      {tasks.length > 0 && (
        <View style={styles.summary}>
          <Text style={styles.summaryText}>
            Total: {tasks.length} | Completed: {tasks.filter(task => task.done).length}
          </Text>
        </View>
      )}

      {}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No tasks yet! Add your first task above.</Text>
          </View>
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    paddingTop: 60,
    backgroundColor: "#f9f9f9" 
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  inputRow: { 
    flexDirection: "row", 
    marginBottom: 20,
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "white",
    fontSize: 16,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: "#36aed6ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 60,
    alignItems: "center",
  },
  addButtonText: { 
    color: "white", 
    fontWeight: "bold",
    fontSize: 16,
  },
  summary: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    alignItems: "center",
  },
  summaryText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  list: {
    flex: 1,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    padding: 15,
    backgroundColor: "white",
    borderRadius: 8,
    borderColor: "#ddd",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    fontSize: 20,
    width: 24,
    textAlign: "center",
  },
  taskTextContainer: {
    flex: 1,
  },
  taskText: { 
    fontSize: 16,
    color: "#333",
  },
  taskTextDone: { 
    textDecorationLine: "line-through", 
    color: "#888" 
  },
  deleteButton: {
    padding: 5,
    backgroundColor: "#ff4444",
    borderRadius: 5,
  },
  deleteIcon: { 
    fontSize: 16,
    color: "white",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },
  emptyStateText: {
    fontSize: 16,
    color: "#888",
    textAlign: "center",
  },
});
