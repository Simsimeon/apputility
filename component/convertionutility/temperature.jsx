import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from '../../styles/temperature.styles';
import Safescreen from '../safeScreenArea';

const UNITS = [
    { key: 'celsius', label: 'Celsius', symbol: '°C', icon: '🌡️' },
    { key: 'fahrenheit', label: 'Fahrenheit', symbol: '°F', icon: '🔥' },
    { key: 'kelvin', label: 'Kelvin', symbol: 'K', icon: '❄️' },
];

// Local conversion so the converter works offline / instantly
const convertLocal = (val, from, to) => {
    const v = parseFloat(val);
    if (isNaN(v)) return '';
    if (from === to) return v.toString();

    // Normalise to Celsius first
    let c;
    if (from === 'celsius') c = v;
    else if (from === 'fahrenheit') c = (v - 32) * (5 / 9);
    else c = v - 273.15; // kelvin

    // Celsius to target
    let out;
    if (to === 'celsius') out = c;
    else if (to === 'fahrenheit') out = c * (9 / 5) + 32;
    else out = c + 273.15; // kelvin

    return out % 1 === 0 ? out.toString() : out.toFixed(2);
};

const FORMULAS = {
    'celsius-fahrenheit': '(°C × 9/5) + 32 = °F',
    'celsius-kelvin': '°C + 273.15 = K',
    'fahrenheit-celsius': '(°F − 32) × 5/9 = °C',
    'fahrenheit-kelvin': '(°F − 32) × 5/9 + 273.15 = K',
    'kelvin-celsius': 'K − 273.15 = °C',
    'kelvin-fahrenheit': '(K − 273.15) × 9/5 + 32 = °F',
};

const TemperatureConverter = () => {
    const [value, setValue] = useState('20');
    const [result, setResult] = useState('');
    const [fromUnit, setFromUnit] = useState('celsius');
    const [toUnit, setToUnit] = useState('fahrenheit');
    const [loading, setLoading] = useState(false);
    const spinAnim = useRef(new Animated.Value(0)).current;
    const insets = useSafeAreaInsets();

    const getUnit = (key) => UNITS.find((u) => u.key === key);

    // Live conversion as the user types
    useEffect(() => {
        const handler = setTimeout(() => {
            if (value === '' || isNaN(value)) {
                setResult('');
                return;
            }
            const r = convertLocal(value, fromUnit, toUnit);
            setResult(r);
        }, 150);

        return () => clearTimeout(handler);
    }, [value, fromUnit, toUnit]);

    const handleSwap = () => {
        Animated.timing(spinAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
        }).start(() => spinAnim.setValue(0));

        const tmp = fromUnit;
        setFromUnit(toUnit);
        setToUnit(tmp);
    };

    const spin = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    const router = useRouter();
    return (
        <Safescreen>
            <ScrollView
                style={styles.container}
                contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
                keyboardShouldPersistTaps="handled"
            >
                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
                    <Ionicons name="arrow-back" size={24} color="#94A3B8" />
                </TouchableOpacity>
                <StatusBar barStyle="light-content" />

                {/* ── Header ── */}
                <View style={styles.header}>
                    <Text style={styles.headerIcon}>🌡️</Text>
                    <Text style={styles.headerTitle}>Temperature</Text>
                    <Text style={styles.headerSubtitle}>Instant unit conversion</Text>
                </View>

                {/* ── Input Card ── */}
                <View style={styles.card}>
                    {/* Value input */}
                    <View style={styles.inputSection}>
                        <Text style={styles.label}>Enter Value</Text>
                        <View style={styles.inputRow}>
                            <Text style={styles.inputEmoji}>{getUnit(fromUnit)?.icon}</Text>
                            <TextInput
                                style={styles.amountInput}
                                keyboardType="numeric"
                                value={value}
                                onChangeText={setValue}
                                placeholder="0"
                                placeholderTextColor="#6B7280"
                                selectionColor="#F97316"
                            />
                            <Text style={styles.unitInline}>{getUnit(fromUnit)?.symbol}</Text>
                        </View>
                    </View>

                    {/* From selector */}
                    <Text style={styles.label}>From</Text>
                    <View style={styles.chipRow}>
                        {UNITS.map((u) => (
                            <TouchableOpacity
                                key={u.key}
                                style={[styles.chip, fromUnit === u.key && styles.chipActive]}
                                onPress={() => setFromUnit(u.key)}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.chipIcon}>{u.icon}</Text>
                                <Text style={[styles.chipText, fromUnit === u.key && styles.chipTextActive]}>
                                    {u.symbol}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Swap */}
                    <TouchableOpacity style={styles.swapBtn} onPress={handleSwap} activeOpacity={0.7}>
                        <Animated.Text style={[styles.swapIcon, { transform: [{ rotate: spin }] }]}>
                            ⇅
                        </Animated.Text>
                    </TouchableOpacity>

                    {/* To selector */}
                    <Text style={styles.label}>To</Text>
                    <View style={styles.chipRow}>
                        {UNITS.map((u) => (
                            <TouchableOpacity
                                key={u.key}
                                style={[styles.chip, toUnit === u.key && styles.chipActive]}
                                onPress={() => setToUnit(u.key)}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.chipIcon}>{u.icon}</Text>
                                <Text style={[styles.chipText, toUnit === u.key && styles.chipTextActive]}>
                                    {u.symbol}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* ── Result Card ── */}
                <View style={styles.resultCard}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#FB923C" />
                    ) : value !== '' && !isNaN(value) && result !== '' ? (
                        <View style={styles.resultContent}>
                            <View style={styles.resultRow}>
                                <Text style={styles.resultEmoji}>{getUnit(fromUnit)?.icon}</Text>
                                <View>
                                    <Text style={styles.resultFrom}>
                                        {value} {getUnit(fromUnit)?.symbol}
                                    </Text>
                                    <Text style={styles.resultSub}>{getUnit(fromUnit)?.label}</Text>
                                </View>
                            </View>

                            <Text style={styles.equals}>=</Text>

                            <View style={styles.resultRow}>
                                <Text style={styles.resultEmoji}>{getUnit(toUnit)?.icon}</Text>
                                <View>
                                    <Text style={styles.resultTo}>
                                        {result} {getUnit(toUnit)?.symbol}
                                    </Text>
                                    <Text style={styles.resultSub}>{getUnit(toUnit)?.label}</Text>
                                </View>
                            </View>

                            {/* {FORMULAS[formulaKey] && (
                                <View style={styles.formulaPill}>
                                    <Text style={styles.formulaText}>{FORMULAS[formulaKey]}</Text>
                                </View>
                            )} */}
                        </View>
                    ) : (
                        <Text style={styles.placeholder}>Enter a temperature to convert</Text>
                    )}
                </View>

                {/* ── Quick Reference ── */}
                <View style={styles.refCard}>
                    <Text style={styles.refTitle}>Quick Reference</Text>
                    {[
                        { label: 'Water freezes', c: '0°C', f: '32°F', k: '273.15 K' },
                        { label: 'Body temperature', c: '37°C', f: '98.6°F', k: '310.15 K' },
                        { label: 'Water boils', c: '100°C', f: '212°F', k: '373.15 K' },
                        { label: 'Absolute zero', c: '−273.15°C', f: '−459.67°F', k: '0 K' },
                    ].map((item, i) => (
                        <View key={i} style={[styles.refRow, i === 3 && { borderBottomWidth: 0 }]}>
                            <Text style={styles.refLabel}>{item.label}</Text>
                            <View style={styles.refVals}>
                                <Text style={styles.refVal}>{item.c}</Text>
                                <Text style={styles.refDot}>•</Text>
                                <Text style={styles.refVal}>{item.f}</Text>
                                <Text style={styles.refDot}>•</Text>
                                <Text style={styles.refVal}>{item.k}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </Safescreen>
    );
};



export default TemperatureConverter;