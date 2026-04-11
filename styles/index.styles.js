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
        marginBottom: 36,
    },
    headerBadge: {
        backgroundColor: 'rgba(129,140,248,0.12)',
        borderWidth: 1,
        borderColor: 'rgba(129,140,248,0.25)',
        borderRadius: 100,
        paddingHorizontal: 14,
        paddingVertical: 5,
        marginBottom: 16,
    },
    headerBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#818CF8',
        letterSpacing: 2,
    },
    headerTitle: {
        fontSize: 36,
        fontWeight: '900',
        color: '#F1F5F9',
        letterSpacing: -0.5,
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 15,
        color: '#64748B',
        letterSpacing: 0.2,
    },

    /* ── Section label ── */
    sectionLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#475569',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        marginBottom: 16,
    },

    /* ── Grid ── */
    grid: {
        gap: 14,
        marginBottom: 24,
    },
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 20,
        borderWidth: 1,
        paddingVertical: 20,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 12,
            },
            android: { elevation: 6 },
        }),
    },
    iconCircle: {
        width: 54,
        height: 54,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
    },
    emoji: {
        fontSize: 26,
    },
    cardBody: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#F1F5F9',
        marginBottom: 3,
    },
    cardSubtitle: {
        fontSize: 13,
        color: '#64748B',
        fontWeight: '500',
    },
    arrowChip: {
        width: 34,
        height: 34,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },

    /* ── Banner ── */
    banner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: 'rgba(129,140,248,0.07)',
        borderWidth: 1,
        borderColor: 'rgba(129,140,248,0.15)',
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 18,
    },
    bannerText: {
        fontSize: 14,
        color: '#94A3B8',
        fontWeight: '500',
        flex: 1,
    },
});