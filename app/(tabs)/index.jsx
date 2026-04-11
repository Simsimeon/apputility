import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Safescreen from '../../component/safeScreenArea';
import { styles } from '../../styles/index.styles';

const CONVERTERS = [
    {
        title: 'Length',
        subtitle: 'mm, cm, m, km, in, ft, mi',
        icon: 'resize-outline',
        accent: '#22D3EE',
        accentBg: 'rgba(34,211,238,0.1)',
        accentBorder: 'rgba(34,211,238,0.2)',
        emoji: '📏',
        route: 'converters/length',
    },
    {
        title: 'Temperature',
        subtitle: 'Celsius, Fahrenheit, Kelvin',
        icon: 'thermometer-outline',
        accent: '#FB923C',
        accentBg: 'rgba(249,115,22,0.1)',
        accentBorder: 'rgba(249,115,22,0.2)',
        emoji: '🌡️',
        route: 'converters/temperature',
    },
    {
        title: 'Currency',
        subtitle: 'USD, EUR, GBP, JPY & more',
        icon: 'cash-outline',
        accent: '#818CF8',
        accentBg: 'rgba(129,140,248,0.1)',
        accentBorder: 'rgba(129,140,248,0.2)',
        emoji: '💱',
        route: 'converters/currency',
    },
    {
        title: 'Weight',
        subtitle: 'kg, lb, g, oz, st & more',
        icon: 'barbell-outline',
        accent: '#A78BFA',
        accentBg: 'rgba(167,139,250,0.1)',
        accentBorder: 'rgba(167,139,250,0.2)',
        emoji: '⚖️',
        route: 'converters/weight',
    },
];

const ConversionDashboard = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <Safescreen>
            <ScrollView
                style={styles.container}
                contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
                showsVerticalScrollIndicator={false}
            >
                <StatusBar barStyle="light-content" />

                {/* ── Header ── */}
                <View style={styles.header}>
                    <View style={styles.headerBadge}>
                        <Text style={styles.headerBadgeText}>UTILITY APP</Text>
                    </View>
                    <Text style={styles.headerTitle}>Converters</Text>
                    <Text style={styles.headerSubtitle}>
                        Pick a tool to get started
                    </Text>
                </View>

                {/* ── Section label ── */}
                <Text style={styles.sectionLabel}>Conversion Tools</Text>

                {/* ── Cards ── */}
                <View style={styles.grid}>
                    {CONVERTERS.map((item) => (
                        <TouchableOpacity
                            key={item.route}
                            style={[
                                styles.card,
                                {
                                    borderColor: item.accentBorder,
                                },
                            ]}
                            onPress={() => router.push(item.route)}
                            activeOpacity={0.75}
                        >
                            {/* Icon circle */}
                            <View style={[styles.iconCircle, { backgroundColor: item.accentBg, borderColor: item.accentBorder }]}>
                                <Text style={styles.emoji}>{item.emoji}</Text>
                            </View>

                            {/* Text */}
                            <View style={styles.cardBody}>
                                <Text style={styles.cardTitle}>{item.title}</Text>
                                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                            </View>

                            {/* Arrow */}
                            <View style={[styles.arrowChip, { backgroundColor: item.accentBg }]}>
                                <Ionicons name="arrow-forward" size={16} color={item.accent} />
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* ── Info banner ── */}
                <View style={styles.banner}>
                    <Ionicons name="flash-outline" size={20} color="#818CF8" />
                    <Text style={styles.bannerText}>
                        All conversions are instant and works fine
                    </Text>
                </View>
            </ScrollView>
        </Safescreen>
    );
};



export default ConversionDashboard;