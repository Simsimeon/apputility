import { STORAGE_KEY } from '@/constant/data';
import { styles } from '@/styles/todo.styles';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  FadeInRight,
  FadeInUp,
  FadeOutLeft,
  Layout
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';


const TodoItem = ({ item, onToggle, onDelete, onEdit, isEditing, editingText, setEditingText, onSaveEdit, onCancelEdit }) => {
  return (
    <Animated.View
      entering={FadeInRight}
      exiting={FadeOutLeft}
      layout={Layout.springify()}
      style={styles.todoItem}
    >
      <View style={styles.todoContent}>
        <Pressable
          style={styles.checkboxContainer}
          onPress={() => onToggle(item.id)}
        >
          <View style={[styles.checkbox, item.completed && styles.checkboxChecked]}>
            {item.completed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
          </View>
        </Pressable>

        {isEditing ? (
          <TextInput
            style={styles.editInput}
            value={editingText}
            onChangeText={setEditingText}
            autoFocus
            onBlur={onSaveEdit}
            onSubmitEditing={onSaveEdit}
          />
        ) : (
          <Pressable style={{ flex: 1 }} onPress={() => onToggle(item.id)}>
            <Text style={[styles.todoText, item.completed && styles.todoTextCompleted]}>
              {item.text}
            </Text>
          </Pressable>
        )}
      </View>

      <View style={styles.actionButtons}>
        {isEditing ? (
          <TouchableOpacity onPress={onCancelEdit} style={styles.actionButton}>
            <Ionicons name="close-circle-outline" size={22} color="#94A3B8" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => onEdit(item)} style={styles.actionButton}>
            <Ionicons name="create-outline" size={20} color="#818CF8" />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={() => Alert.alert('Delete', 'Are you sure you want to delete this task?',
            [{ text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => onDelete(item.id) }])}
          style={styles.actionButton}
        >
          <Ionicons name="trash-outline" size={20} color="#F87171" />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const TodoApp = () => {
  const [task, setTask] = useState('');
  const [taskItems, setTaskItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks(taskItems);
  }, [taskItems]);

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedTasks !== null) {
        setTaskItems(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error('Failed to load tasks', error);
    }
  };

  const saveTasks = async (tasks) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks', error);
    }
  };

  const handleAddTask = () => {
    if (task.trim() === '') return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const newTask = {
      id: Date.now().toString(),
      text: task,
      completed: false,
    };
    setTaskItems([newTask, ...taskItems]);
    setTask('');
    Keyboard.dismiss();
  };

  const toggleTask = (id) => {
    Haptics.selectionAsync();
    setTaskItems(taskItems.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteTask = (id) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setTaskItems(taskItems.filter(item => item.id !== id));
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditingText(item.text);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const saveEdit = () => {
    if (editingText.trim() === '') {
      cancelEdit();
      return;
    }

    setTaskItems(taskItems.map(item =>
      item.id === editingId ? { ...item, text: editingText } : item
    ));
    setEditingId(null);
    setEditingText('');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const clearCompleted = () => {
    const completedCount = taskItems.filter(t => t.completed).length;
    if (completedCount === 0) return;

    Alert.alert(
      "Clear Completed",
      `Are you sure you want to delete all completed tasks?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            setTaskItems(taskItems.filter(item => !item.completed));
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          }
        }
      ]
    );
  };

  const filteredTasks = taskItems.filter(item => {
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>task manager</Text>
            <Text style={styles.subtitle}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
          </View>
          <TouchableOpacity onPress={clearCompleted} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>Clear Done</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.filterContainer}>
          {['all', 'active', 'completed'].map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => {
                setFilter(f);
                Haptics.selectionAsync();
              }}
              style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={filteredTasks}
          renderItem={({ item }) => (
            <TodoItem
              item={item}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={startEdit}
              isEditing={editingId === item.id}
              editingText={editingText}
              setEditingText={setEditingText}
              onSaveEdit={saveEdit}
              onCancelEdit={cancelEdit}
            />
          )}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          style={{ flex: 1 }}
          ListEmptyComponent={() => (
            <Animated.View entering={FadeInUp} style={styles.emptyState}>
              <Ionicons name="clipboard-outline" size={80} color="#334155" />
              <Text style={styles.emptyText}>No tasks found</Text>
              <Text style={styles.emptySubtext}>Add a new task to get started!</Text>
            </Animated.View>
          )}
        />

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder={'Write a task'}
            placeholderTextColor="#64748B"
            value={task}
            onChangeText={text => setTask(text)}
          />
          <TouchableOpacity onPress={handleAddTask}>
            <View style={styles.addWrapper}>
              <Ionicons name="add" size={32} color="white" />
            </View>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};


export default TodoApp;