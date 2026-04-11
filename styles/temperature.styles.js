import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    /* ── Layout ── */
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 48 : 60,
    },

    /* ── Header ── */
    header: { alignItems: 'center', marginBottom: 28 },
    headerIcon: { fontSize: 40, marginBottom: 8 },
    headerTitle: { fontSize: 28, fontWeight: '800', color: '#F1F5F9', letterSpacing: 0.5 },
    headerSubtitle: { fontSize: 14, color: '#64748B', marginTop: 4, letterSpacing: 0.3 },

    /* ── Card ── */
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 24,
        padding: 24,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(249,115,22,0.15)',
        ...Platform.select({
            ios: { shadowColor: '#F97316', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 24 },
            android: { elevation: 12 },
        }),
    },

    /* ── Input ── */
    inputSection: { marginBottom: 20 },
    label: {
        fontSize: 13, fontWeight: '600', color: '#94A3B8',
        textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 10,
    },
    inputRow: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: '#0F172A', borderRadius: 16,
        paddingHorizontal: 16, paddingVertical: 4,
        borderWidth: 1.5, borderColor: 'rgba(249,115,22,0.25)',
    },
    inputEmoji: { fontSize: 28, marginRight: 12 },
    amountInput: { flex: 1, fontSize: 32, fontWeight: '700', color: '#F1F5F9', paddingVertical: 12 },
    unitInline: { fontSize: 20, fontWeight: '700', color: '#F97316', marginLeft: 8 },

    /* ── Chips ── */
    chipRow: { flexDirection: 'row', gap: 10, marginBottom: 8 },
    chip: {
        flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: 6, backgroundColor: '#0F172A', borderRadius: 14, paddingVertical: 14,
        borderWidth: 1.5, borderColor: 'rgba(100,116,139,0.3)',
    },
    chipActive: { borderColor: '#F97316', backgroundColor: 'rgba(249,115,22,0.1)' },
    chipIcon: { fontSize: 18 },
    chipText: { fontSize: 16, fontWeight: '700', color: '#64748B' },
    chipTextActive: { color: '#FB923C' },

    /* ── Swap ── */
    swapBtn: {
        alignSelf: 'center', backgroundColor: '#EA580C',
        width: 48, height: 48, borderRadius: 24,
        alignItems: 'center', justifyContent: 'center', marginVertical: 10,
        ...Platform.select({
            ios: { shadowColor: '#EA580C', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 12 },
            android: { elevation: 8 },
        }),
    },
    swapIcon: { fontSize: 24, color: '#FFF', fontWeight: '700' },

    /* ── Result Card ── */
    resultCard: {
        backgroundColor: '#1E293B', borderRadius: 24, padding: 24,
        minHeight: 140, justifyContent: 'center', marginBottom: 16,
        borderWidth: 1, borderColor: 'rgba(249,115,22,0.15)',
        ...Platform.select({
            ios: { shadowColor: '#F97316', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 16 },
            android: { elevation: 8 },
        }),
    },
    resultContent: { alignItems: 'center' },
    resultRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    resultEmoji: { fontSize: 36 },
    resultFrom: { fontSize: 22, fontWeight: '700', color: '#CBD5E1' },
    resultSub: { fontSize: 12, color: '#64748B', marginTop: 2 },
    equals: { fontSize: 28, color: '#475569', marginVertical: 8, fontWeight: '300' },
    resultTo: { fontSize: 26, fontWeight: '800', color: '#FB923C' },

    /* ── Formula Pill ── */
    formulaPill: {
        marginTop: 16, backgroundColor: 'rgba(249,115,22,0.12)',
        paddingHorizontal: 16, paddingVertical: 8, borderRadius: 100,
        borderWidth: 1, borderColor: 'rgba(249,115,22,0.2)',
    },
    formulaText: { fontSize: 13, color: '#FDBA74', fontWeight: '600', letterSpacing: 0.3 },

    placeholder: { fontSize: 16, color: '#475569', textAlign: 'center', fontStyle: 'italic' },

    /* ── Reference Card ── */
    refCard: {
        backgroundColor: '#1E293B', borderRadius: 24, padding: 24,
        borderWidth: 1, borderColor: 'rgba(100,116,139,0.15)',
    },
    refTitle: {
        fontSize: 16, fontWeight: '700', color: '#94A3B8',
        marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1,
    },
    refRow: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(100,116,139,0.12)' },
    refLabel: { fontSize: 14, fontWeight: '600', color: '#CBD5E1', marginBottom: 4 },
    refVals: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    refVal: { fontSize: 13, color: '#64748B', fontWeight: '500' },
    refDot: { fontSize: 10, color: '#334155' },
});