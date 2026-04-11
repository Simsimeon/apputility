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
        borderColor: 'rgba(34,211,238,0.15)',
        ...Platform.select({
            ios: { shadowColor: '#22D3EE', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 24 },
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
        borderWidth: 1.5, borderColor: 'rgba(34,211,238,0.25)',
    },
    amountInput: { flex: 1, fontSize: 32, fontWeight: '700', color: '#F1F5F9', paddingVertical: 12 },
    unitBadge: {
        backgroundColor: 'rgba(34,211,238,0.15)',
        paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10,
        borderWidth: 1, borderColor: 'rgba(34,211,238,0.3)',
    },
    unitBadgeText: { fontSize: 18, fontWeight: '800', color: '#22D3EE' },

    /* ── Chips ── */
    chipGrid: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 8,
    },
    chip: {
        width: '22%', flexGrow: 1,
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#0F172A', borderRadius: 14,
        paddingVertical: 12,
        borderWidth: 1.5, borderColor: 'rgba(100,116,139,0.3)',
    },
    chipActive: { borderColor: '#22D3EE', backgroundColor: 'rgba(34,211,238,0.08)' },
    chipSymbol: { fontSize: 16, fontWeight: '800', color: '#64748B' },
    chipSymbolActive: { color: '#22D3EE' },
    chipLabel: { fontSize: 10, color: '#475569', marginTop: 2, fontWeight: '500' },
    chipLabelActive: { color: '#67E8F9' },

    /* ── Swap ── */
    swapBtn: {
        alignSelf: 'center', backgroundColor: '#0891B2',
        width: 48, height: 48, borderRadius: 24,
        alignItems: 'center', justifyContent: 'center', marginVertical: 10,
        ...Platform.select({
            ios: { shadowColor: '#0891B2', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 12 },
            android: { elevation: 8 },
        }),
    },
    swapIcon: { fontSize: 24, color: '#FFF', fontWeight: '700' },

    /* ── Result Card ── */
    resultCard: {
        backgroundColor: '#1E293B', borderRadius: 24, padding: 24,
        minHeight: 140, justifyContent: 'center', marginBottom: 16,
        borderWidth: 1, borderColor: 'rgba(34,211,238,0.15)',
        ...Platform.select({
            ios: { shadowColor: '#22D3EE', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 16 },
            android: { elevation: 8 },
        }),
    },
    resultContent: { alignItems: 'center' },
    resultRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    resultUnitCircle: {
        width: 48, height: 48, borderRadius: 24,
        backgroundColor: 'rgba(34,211,238,0.1)',
        borderWidth: 1.5, borderColor: 'rgba(34,211,238,0.25)',
        alignItems: 'center', justifyContent: 'center',
    },
    resultUnitCircleText: { fontSize: 16, fontWeight: '800', color: '#67E8F9' },
    resultUnitCircleTo: { backgroundColor: 'rgba(34,211,238,0.18)', borderColor: '#22D3EE' },
    resultUnitCircleTextTo: { fontSize: 16, fontWeight: '800', color: '#22D3EE' },
    resultFrom: { fontSize: 20, fontWeight: '700', color: '#CBD5E1' },
    equals: { fontSize: 28, color: '#475569', marginVertical: 8, fontWeight: '300' },
    resultTo: { fontSize: 24, fontWeight: '800', color: '#22D3EE' },

    /* ── Factor Pill ── */
    factorPill: {
        marginTop: 16, backgroundColor: 'rgba(34,211,238,0.1)',
        paddingHorizontal: 16, paddingVertical: 8, borderRadius: 100,
        borderWidth: 1, borderColor: 'rgba(34,211,238,0.2)',
    },
    factorText: { fontSize: 13, color: '#67E8F9', fontWeight: '600', letterSpacing: 0.3 },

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
    refRow: {
        flexDirection: 'row', alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1, borderBottomColor: 'rgba(100,116,139,0.12)',
    },
    refLeft: { flex: 1, fontSize: 15, fontWeight: '600', color: '#CBD5E1' },
    refArrow: { fontSize: 16, color: '#22D3EE', marginHorizontal: 12, fontWeight: '700' },
    refRight: { flex: 1, fontSize: 15, fontWeight: '600', color: '#67E8F9', textAlign: 'right' },
});