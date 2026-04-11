import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 48 : 60,
    },

    /* ── Header ── */
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#F1F5F9',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 2,
    },
    addBtn: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#818CF8',
        alignItems: 'center',
        justifyContent: 'center',
        ...Platform.select({
            ios: {
                shadowColor: '#818CF8',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.4,
                shadowRadius: 12,
            },
            android: { elevation: 8 },
        }),
    },

    /* ── Search ── */
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E293B',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 10,
        gap: 10,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(100,116,139,0.15)',
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: '#E2E8F0',
        fontWeight: '500',
    },

    /* ── Notes Grid ── */
    row: {
        gap: 12,
        marginBottom: 12,
    },
    noteCard: {
        flex: 1,
        backgroundColor: '#1E293B',
        borderRadius: 18,
        padding: 16,
        minHeight: 130,
        borderWidth: 1,
        justifyContent: 'space-between',
        overflow: 'hidden',
    },
    accentBar: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        borderTopLeftRadius: 18,
        borderTopRightRadius: 18,
    },
    noteTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#F1F5F9',
        marginBottom: 6,
        marginTop: 4,
    },
    noteBody: {
        fontSize: 13,
        color: '#94A3B8',
        lineHeight: 18,
        flex: 1,
    },
    noteDate: {
        fontSize: 11,
        color: '#475569',
        marginTop: 10,
        fontWeight: '500',
    },

    /* ── Empty State ── */
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 100,
    },
    emptyIcon: {
        fontSize: 56,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#CBD5E1',
        marginBottom: 6,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#64748B',
    },

    /* ── Modal ── */
    modalContainer: {
        flex: 1,
        backgroundColor: '#0F172A',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 48 : 16,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    modalHeaderRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    deleteBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(248,113,113,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveBtn: {
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: '#818CF8',
    },
    saveBtnText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
    },

    /* ── Color Picker ── */
    colorPicker: {
        flexDirection: 'row',
        gap: 10,
        paddingVertical: 16,
        justifyContent: 'center',
    },
    colorDot: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    colorDotActive: {
        borderColor: '#F1F5F9',
        ...Platform.select({
            ios: {
                shadowColor: '#FFF',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
            },
        }),
    },

    /* ── Modal Inputs ── */
    modalTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#F1F5F9',
        paddingVertical: 12,
    },
    modalBody: {
        flex: 1,
        fontSize: 16,
        color: '#CBD5E1',
        lineHeight: 24,
        fontWeight: '400',
    },
});