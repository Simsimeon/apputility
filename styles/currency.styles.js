import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 48 : 60,
    },
    header: {
        alignItems: 'center',
        marginBottom: 28,
    },
    headerIcon: {
        fontSize: 40,
        marginBottom: 8,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#F1F5F9',
        letterSpacing: 0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 4,
        letterSpacing: 0.3,
    },
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 24,
        padding: 24,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(129, 140, 248, 0.15)',
        ...Platform.select({
            ios: {
                shadowColor: '#818CF8',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.12,
                shadowRadius: 24,
            },
            android: {
                elevation: 12,
            },
        }),
    },
    inputSection: {
        marginBottom: 24,
    },
    inputLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#94A3B8',
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        marginBottom: 10,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0F172A',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 4,
        borderWidth: 1.5,
        borderColor: 'rgba(129, 140, 248, 0.25)',
    },
    currencySymbol: {
        fontSize: 28,
        marginRight: 12,
    },
    amountInput: {
        flex: 1,
        fontSize: 32,
        fontWeight: '700',
        color: '#F1F5F9',
        paddingVertical: 12,
    },
    selectorsContainer: {
        gap: 0,
    },
    selectorBlock: {
        marginBottom: 4,
    },
    selectorLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#94A3B8',
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        marginBottom: 8,
    },
    pickerWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0F172A',
        borderRadius: 14,
        paddingLeft: 14,
        borderWidth: 1,
        borderColor: 'rgba(100, 116, 139, 0.3)',
        overflow: 'hidden',
    },
    pickerFlag: {
        fontSize: 22,
        marginRight: 4,
    },
    picker: {
        flex: 1,
        color: '#E2E8F0',
        height: 52,
    },
    pickerItem: {
        fontSize: 16,
        color: '#E2E8F0',
    },
    swapButton: {
        alignSelf: 'center',
        backgroundColor: '#4F46E5',
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
        ...Platform.select({
            ios: {
                shadowColor: '#4F46E5',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.4,
                shadowRadius: 12,
            },
            android: {
                elevation: 8,
            },
        }),
    },
    swapIcon: {
        fontSize: 24,
        color: '#FFFFFF',
        fontWeight: '700',
    },
    resultCard: {
        backgroundColor: '#1E293B',
        borderRadius: 24,
        padding: 24,
        minHeight: 140,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(129, 140, 248, 0.15)',
        ...Platform.select({
            ios: {
                shadowColor: '#818CF8',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.08,
                shadowRadius: 16,
            },
            android: {
                elevation: 8,
            },
        }),
    },
    resultContent: {
        alignItems: 'center',
    },
    resultRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    resultFromFlag: {
        fontSize: 36,
    },
    resultFromAmount: {
        fontSize: 22,
        fontWeight: '700',
        color: '#CBD5E1',
    },
    resultFromName: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 2,
    },
    resultEquals: {
        fontSize: 28,
        color: '#475569',
        marginVertical: 8,
        fontWeight: '300',
    },
    resultToFlag: {
        fontSize: 36,
    },
    resultToAmount: {
        fontSize: 26,
        fontWeight: '800',
        color: '#818CF8',
    },
    resultToName: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 2,
    },
    rateChip: {
        marginTop: 16,
        backgroundColor: 'rgba(79, 70, 229, 0.15)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: 'rgba(129, 140, 248, 0.2)',
    },
    rateText: {
        fontSize: 13,
        color: '#A5B4FC',
        fontWeight: '600',
        letterSpacing: 0.3,
    },
    placeholderText: {
        fontSize: 16,
        color: '#475569',
        textAlign: 'center',
        fontStyle: 'italic',
    },
});
