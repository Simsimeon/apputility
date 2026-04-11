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
        alignItems: 'center',
        marginBottom: 16,
    },
    headerIcon: { fontSize: 32, marginBottom: 4 },
    headerTitle: { fontSize: 22, fontWeight: '800', color: '#F1F5F9', letterSpacing: 0.5 },

    /* ── Time Display ── */
    timeContainer: {
        alignItems: 'center',
        marginBottom: 32,
    },
    timeRing: {
        width: 240,
        height: 240,
        borderRadius: 120,
        borderWidth: 3,
        borderColor: 'rgba(251,146,60,0.25)',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(30,41,59,0.6)',
    },
    timeInner: {
        alignItems: 'center',
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    timeDigit: {
        fontSize: 56,
        fontWeight: '200',
        color: '#F1F5F9',
        fontVariant: ['tabular-nums'],
        width: 68,
        textAlign: 'center',
    },
    timeSep: {
        fontSize: 48,
        fontWeight: '200',
        color: '#475569',
        marginHorizontal: -2,
    },
    timeCs: {
        fontSize: 36,
        fontWeight: '300',
        color: '#FB923C',
        fontVariant: ['tabular-nums'],
        width: 44,
    },
    timeLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        marginTop: 8,
    },

    /* ── Controls ── */
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
        marginBottom: 32,
    },
    controlBtn: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    controlBtnPlaceholder: {
        width: 72,
    },
    primaryBtn: {
        width: 76,
        height: 76,
        borderRadius: 38,
        ...Platform.select({
            ios: {
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.4,
                shadowRadius: 16,
            },
            android: { elevation: 10 },
        }),
    },
    startBtn: {
        backgroundColor: '#16A34A',
        ...Platform.select({
            ios: { shadowColor: '#16A34A' },
        }),
    },
    stopBtn: {
        backgroundColor: '#DC2626',
        ...Platform.select({
            ios: { shadowColor: '#DC2626' },
        }),
    },
    secondaryBtn: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: '#1E293B',
        borderWidth: 1.5,
        borderColor: 'rgba(100,116,139,0.25)',
        gap: 2,
    },
    secondaryBtnText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#94A3B8',
        marginTop: 2,
    },

    /* ── Laps ── */
    lapsContainer: {
        flex: 1,
    },
    lapsTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#475569',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        marginBottom: 12,
    },
    lapRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(100,116,139,0.1)',
    },
    lapRowBest: {
        backgroundColor: 'rgba(34,197,94,0.06)',
        borderRadius: 12,
        borderBottomWidth: 0,
        marginBottom: 2,
    },
    lapRowWorst: {
        backgroundColor: 'rgba(239,68,68,0.06)',
        borderRadius: 12,
        borderBottomWidth: 0,
        marginBottom: 2,
    },
    lapNumWrap: {
        width: 40,
    },
    lapNum: {
        fontSize: 15,
        fontWeight: '700',
        color: '#64748B',
    },
    lapDelta: {
        flex: 1,
        fontSize: 18,
        fontWeight: '600',
        color: '#CBD5E1',
        fontVariant: ['tabular-nums'],
    },
    lapTotal: {
        fontSize: 14,
        fontWeight: '500',
        color: '#475569',
        fontVariant: ['tabular-nums'],
    },
    lapTextBest: {
        color: '#4ADE80',
    },
    lapTextWorst: {
        color: '#F87171',
    },
});