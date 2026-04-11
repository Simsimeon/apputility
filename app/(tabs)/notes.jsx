import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Safescreen from '../../component/safeScreenArea';
import { styles } from '../../styles/note.styles';

const STORAGE_KEY = '@notes_data';

const COLORS = [
    '#818CF8', // indigo
    '#FB923C', // orange
    '#22D3EE', // cyan
    '#A78BFA', // purple
    '#4ADE80', // green
    '#F472B6', // pink
    '#FBBF24', // amber
    '#F87171', // red
];

const formatDate = (ts) => {
    const d = new Date(ts);
    const now = new Date();
    const diff = now - d;

    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;

    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

const Notes = () => {
    const [notes, setNotes] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingNote, setEditingNote] = useState(null);
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [selectedColor, setSelectedColor] = useState(COLORS[0]);
    const [searchQuery, setSearchQuery] = useState('');
    const insets = useSafeAreaInsets();

    // Load notes from storage
    useEffect(() => {
        (async () => {
            try {
                const raw = await AsyncStorage.getItem(STORAGE_KEY);
                if (raw) setNotes(JSON.parse(raw));
            } catch (e) {
                console.log('Failed to load notes', e);
            }
        })();
    }, []);

    // Save notes to storage
    const persist = useCallback(async (data) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.log('Failed to save notes', e);
        }
    }, []);

    const openNew = () => {
        setEditingNote(null);
        setTitle('');
        setBody('');
        setSelectedColor(COLORS[Math.floor(Math.random() * COLORS.length)]);
        setModalVisible(true);
    };

    const openEdit = (note) => {
        setEditingNote(note);
        setTitle(note.title);
        setBody(note.body);
        setSelectedColor(note.color);
        setModalVisible(true);
    };

    const saveNote = () => {
        if (!title.trim() && !body.trim()) {
            setModalVisible(false);
            return;
        }

        let updated;
        if (editingNote) {
            updated = notes.map((n) =>
                n.id === editingNote.id
                    ? { ...n, title: title.trim(), body: body.trim(), color: selectedColor, updatedAt: Date.now() }
                    : n
            );
        } else {
            const newNote = {
                id: Date.now().toString(),
                title: title.trim(),
                body: body.trim(),
                color: selectedColor,
                createdAt: Date.now(),
                updatedAt: Date.now(),
            };
            updated = [newNote, ...notes];
        }

        setNotes(updated);
        persist(updated);
        setModalVisible(false);
    };

    const deleteNote = (id) => {
        Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                    const updated = notes.filter((n) => n.id !== id);
                    setNotes(updated);
                    persist(updated);
                    setModalVisible(false);
                },
            },
        ]);
    };

    const filtered = searchQuery.trim()
        ? notes.filter(
            (n) =>
                n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                n.body.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : notes;

    return (
        <Safescreen>
            <View style={styles.container}>
                <StatusBar barStyle="light-content" />

                {/* ── Header ── */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.headerTitle}>Notes</Text>
                        <Text style={styles.headerSubtitle}>
                            {notes.length} {notes.length === 1 ? 'note' : 'notes'}
                        </Text>
                    </View>
                    <TouchableOpacity style={styles.addBtn} onPress={openNew} activeOpacity={0.7}>
                        <Ionicons name="add" size={26} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                {/* ── Search ── */}
                <View style={styles.searchRow}>
                    <Ionicons name="search-outline" size={18} color="#64748B" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search notes…"
                        placeholderTextColor="#475569"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        selectionColor="#818CF8"
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={18} color="#475569" />
                        </TouchableOpacity>
                    )}
                </View>

                {/* ── Notes List ── */}
                {filtered.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>📝</Text>
                        <Text style={styles.emptyTitle}>
                            {searchQuery ? 'No matches' : 'No notes yet'}
                        </Text>
                        <Text style={styles.emptySubtitle}>
                            {searchQuery
                                ? 'Try a different search term'
                                : 'Tap + to create your first note'}
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={filtered}
                        keyExtractor={(item) => item.id}
                        numColumns={2}
                        columnWrapperStyle={styles.row}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[styles.noteCard, { borderColor: item.color + '30' }]}
                                onPress={() => openEdit(item)}
                                activeOpacity={0.75}
                            >
                                {/* Color accent bar */}
                                <View style={[styles.accentBar, { backgroundColor: item.color }]} />

                                {item.title ? (
                                    <Text style={styles.noteTitle} numberOfLines={2}>
                                        {item.title}
                                    </Text>
                                ) : null}
                                {item.body ? (
                                    <Text style={styles.noteBody} numberOfLines={4}>
                                        {item.body}
                                    </Text>
                                ) : null}
                                <Text style={styles.noteDate}>{formatDate(item.updatedAt)}</Text>
                            </TouchableOpacity>
                        )}
                    />
                )}

                {/* ── Editor Modal ── */}
                <Modal
                    visible={modalVisible}
                    animationType="slide"
                    presentationStyle="pageSheet"
                    onRequestClose={() => saveNote()}
                >
                    <KeyboardAvoidingView
                        style={styles.modalContainer}
                        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    >
                        {/* Modal header */}
                        <View style={styles.modalHeader}>
                            <TouchableOpacity onPress={() => saveNote()}>
                                <Ionicons name="arrow-back" size={24} color="#94A3B8" />
                            </TouchableOpacity>
                            <View style={styles.modalHeaderRight}>
                                {editingNote && (
                                    <TouchableOpacity
                                        onPress={() => deleteNote(editingNote.id)}
                                        style={styles.deleteBtn}
                                    >
                                        <Ionicons name="trash-outline" size={20} color="#F87171" />
                                    </TouchableOpacity>
                                )}
                                <TouchableOpacity onPress={() => saveNote()} style={styles.saveBtn}>
                                    <Text style={styles.saveBtnText}>Save</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Color picker */}
                        <View style={styles.colorPicker}>
                            {COLORS.map((c) => (
                                <TouchableOpacity
                                    key={c}
                                    style={[
                                        styles.colorDot,
                                        { backgroundColor: c },
                                        selectedColor === c && styles.colorDotActive,
                                    ]}
                                    onPress={() => setSelectedColor(c)}
                                />
                            ))}
                        </View>

                        {/* Title */}
                        <TextInput
                            style={styles.modalTitle}
                            placeholder="Title"
                            placeholderTextColor="#475569"
                            value={title}
                            onChangeText={setTitle}
                            selectionColor="#818CF8"
                            autoFocus={!editingNote}
                        />

                        {/* Body */}
                        <TextInput
                            style={styles.modalBody}
                            placeholder="Start writing…"
                            placeholderTextColor="#334155"
                            value={body}
                            onChangeText={setBody}
                            selectionColor="#818CF8"
                            multiline
                            textAlignVertical="top"
                        />
                    </KeyboardAvoidingView>
                </Modal>
            </View>
        </Safescreen>
    );
};



export default Notes;