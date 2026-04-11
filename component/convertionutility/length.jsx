import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
    Animated,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from '../../styles/length.styles';
import Safescreen from '../safeScreenArea';

const UNITS = [
    { key: 'mm', label: 'Millimeter', symbol: 'mm', toMeters: 0.001 },
    { key: 'cm', label: 'Centimeter', symbol: 'cm', toMeters: 0.01 },
    { key: 'm', label: 'Meter', symbol: 'm', toMeters: 1 },
    { key: 'km', label: 'Kilometer', symbol: 'km', toMeters: 1000 },
    { key: 'in', label: 'Inch', symbol: 'in', toMeters: 0.0254 },
    { key: 'ft', label: 'Foot', symbol: 'ft', toMeters: 0.3048 },
    { key: 'yd', label: 'Yard', symbol: 'yd', toMeters: 0.9144 },
    { key: 'mi', label: 'Mile', symbol: 'mi', toMeters: 1609.344 },
];

const convertLength = (val, from, to) => {
    const v = parseFloat(val);
    if (isNaN(v)) return '';
    if (from === to) return v.toString();

    const fromUnit = UNITS.find((u) => u.key === from);
    const toUnit = UNITS.find((u) => u.key === to);
    if (!fromUnit || !toUnit) return '';

    const meters = v * fromUnit.toMeters;
    const result = meters / toUnit.toMeters;

    // Smart formatting – avoid super long decimals but keep precision
    if (result === 0) return '0';
    if (Math.abs(result) >= 1) return parseFloat(result.toPrecision(10)).toString();
    return result.toFixed(8).replace(/0+$/, '').replace(/\.$/, '');
};

const LengthConverter = () => {
    const [value, setValue] = useState('1');
    const [result, setResult] = useState('');
    const [fromUnit, setFromUnit] = useState('m');
    const [toUnit, setToUnit] = useState('ft');
    const spinAnim = useRef(new Animated.Value(0)).current;
    const insets = useSafeAreaInsets();

    const getUnit = (key) => UNITS.find((u) => u.key === key);

    useEffect(() => {
        const handler = setTimeout(() => {
            if (value === '' || isNaN(value)) {
                setResult('');
                return;
            }
            setResult(convertLength(value, fromUnit, toUnit));
        }, 100);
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

    const ChipGrid = ({ selected, onSelect }) => (
        <View style={styles.chipGrid}>
            {UNITS.map((u) => (
                <TouchableOpacity
                    key={u.key}
                    style={[styles.chip, selected === u.key && styles.chipActive]}
                    onPress={() => onSelect(u.key)}
                    activeOpacity={0.7}
                >
                    <Text style={[styles.chipSymbol, selected === u.key && styles.chipSymbolActive]}>
                        {u.symbol}
                    </Text>
                    <Text style={[styles.chipLabel, selected === u.key && styles.chipLabelActive]}>
                        {u.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
    const router = useRouter();
    return (
        <Safescreen>
            <ScrollView
                style={styles.container}
                contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
                keyboardShouldPersistTaps="handled"
            >
                <StatusBar barStyle="light-content" />
                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20, marginLeft: 1 }}>
                    <Ionicons name="arrow-back" size={24} color="#94A3B8" />
                </TouchableOpacity>
                {/* ── Header ── */}
                <View style={styles.header}>
                    <Text style={styles.headerIcon}>📏</Text>
                    <Text style={styles.headerTitle}>Length</Text>
                    <Text style={styles.headerSubtitle}>Metric & Imperial conversion</Text>
                </View>

                {/* ── Input Card ── */}
                <View style={styles.card}>
                    {/* Value input */}
                    <View style={styles.inputSection}>
                        <Text style={styles.label}>Enter Value</Text>
                        <View style={styles.inputRow}>
                            <TextInput
                                style={styles.amountInput}
                                keyboardType="numeric"
                                value={value}
                                onChangeText={setValue}
                                placeholder="0"
                                placeholderTextColor="#6B7280"
                                selectionColor="#22D3EE"
                            />
                            <View style={styles.unitBadge}>
                                <Text style={styles.unitBadgeText}>{getUnit(fromUnit)?.symbol}</Text>
                            </View>
                        </View>
                    </View>

                    {/* From selector */}
                    <Text style={styles.label}>From</Text>
                    <ChipGrid selected={fromUnit} onSelect={setFromUnit} />

                    {/* Swap */}
                    <TouchableOpacity style={styles.swapBtn} onPress={handleSwap} activeOpacity={0.7}>
                        <Animated.Text style={[styles.swapIcon, { transform: [{ rotate: spin }] }]}>
                            ⇅
                        </Animated.Text>
                    </TouchableOpacity>

                    {/* To selector */}
                    <Text style={styles.label}>To</Text>
                    <ChipGrid selected={toUnit} onSelect={setToUnit} />
                </View>

                {/* ── Result Card ── */}
                <View style={styles.resultCard}>
                    {value !== '' && !isNaN(value) && result !== '' ? (
                        <View style={styles.resultContent}>
                            <View style={styles.resultRow}>
                                <View style={styles.resultUnitCircle}>
                                    <Text style={styles.resultUnitCircleText}>
                                        {getUnit(fromUnit)?.symbol}
                                    </Text>
                                </View>
                                <View>
                                    <Text style={styles.resultFrom}>
                                        {value} {getUnit(fromUnit)?.label}
                                    </Text>
                                </View>
                            </View>

                            <Text style={styles.equals}>=</Text>

                            <View style={styles.resultRow}>
                                <View style={[styles.resultUnitCircle, styles.resultUnitCircleTo]}>
                                    <Text style={styles.resultUnitCircleTextTo}>
                                        {getUnit(toUnit)?.symbol}
                                    </Text>
                                </View>
                                <View>
                                    <Text style={styles.resultTo}>
                                        {result} {getUnit(toUnit)?.label}
                                    </Text>
                                </View>
                            </View>

                            {/* Factor pill */}
                            <View style={styles.factorPill}>
                                <Text style={styles.factorText}>
                                    1 {getUnit(fromUnit)?.symbol} ={' '}
                                    {convertLength('1', fromUnit, toUnit)} {getUnit(toUnit)?.symbol}
                                </Text>
                            </View>
                        </View>
                    ) : (
                        <Text style={styles.placeholder}>Enter a length to convert</Text>
                    )}
                </View>

                {/* ── Quick Reference ── */}
                <View style={styles.refCard}>
                    <Text style={styles.refTitle}>Common Equivalents</Text>
                    {[
                        { left: '1 inch', right: '2.54 cm' },
                        { left: '1 foot', right: '30.48 cm' },
                        { left: '1 meter', right: '3.281 ft' },
                        { left: '1 yard', right: '0.9144 m' },
                        { left: '1 mile', right: '1.609 km' },
                        { left: '1 km', right: '0.6214 mi' },
                    ].map((item, i, arr) => (
                        <View key={i} style={[styles.refRow, i === arr.length - 1 && { borderBottomWidth: 0 }]}>
                            <Text style={styles.refLeft}>{item.left}</Text>
                            <Text style={styles.refArrow}>→</Text>
                            <Text style={styles.refRight}>{item.right}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </Safescreen>
    );
};



export default LengthConverter;