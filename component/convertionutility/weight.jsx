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
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from '../../styles/weight.styles';
import Safescreen from '../safeScreenArea';

const UNITS = [
    { key: 'kg', label: 'Kilogram', symbol: 'kg', toKg: 1 },
    { key: 'g', label: 'Gram', symbol: 'g', toKg: 0.001 },
    { key: 'mg', label: 'Milligram', symbol: 'mg', toKg: 0.000001 },
    { key: 't', label: 'Metric Ton', symbol: 't', toKg: 1000 },
    { key: 'lb', label: 'Pound', symbol: 'lb', toKg: 0.45359237 },
    { key: 'oz', label: 'Ounce', symbol: 'oz', toKg: 0.0283495 },
    { key: 'st', label: 'Stone', symbol: 'st', toKg: 6.35029 },
    { key: 'ton', label: 'US Ton', symbol: 'ton', toKg: 907.18474 },
];

const convertWeight = (val, from, to) => {
    const v = parseFloat(val);
    if (isNaN(v)) return '';
    if (from === to) return v.toString();

    const fromUnit = UNITS.find((u) => u.key === from);
    const toUnit = UNITS.find((u) => u.key === to);
    if (!fromUnit || !toUnit) return '';

    const kg = v * fromUnit.toKg;
    const result = kg / toUnit.toKg;

    if (result === 0) return '0';
    if (Math.abs(result) >= 1) return parseFloat(result.toPrecision(10)).toString();
    return result.toFixed(8).replace(/0+$/, '').replace(/\.$/, '');
};

const WeightConverter = () => {
    const [value, setValue] = useState('1');
    const [result, setResult] = useState('');
    const [fromUnit, setFromUnit] = useState('kg');
    const [toUnit, setToUnit] = useState('lb');
    const spinAnim = useRef(new Animated.Value(0)).current;
    const insets = useSafeAreaInsets();

    const getUnit = (key) => UNITS.find((u) => u.key === key);

    useEffect(() => {
        const handler = setTimeout(() => {
            if (value === '' || isNaN(value)) {
                setResult('');
                return;
            }
            setResult(convertWeight(value, fromUnit, toUnit));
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
                <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 20, marginTop: 20 }}>
                    <Ionicons name="arrow-back" size={24} color="#94A3B8" />
                </TouchableOpacity>
                {/* ── Header ── */}
                <View style={styles.header}>

                    <Text style={styles.headerIcon}>⚖️</Text>
                    <Text style={styles.headerTitle}>Weight</Text>
                    <Text style={styles.headerSubtitle}>Metric & Imperial conversion</Text>
                </View>

                {/* ── Input Card ── */}
                <View style={styles.card}>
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
                                selectionColor="#A78BFA"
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
                                    {convertWeight('1', fromUnit, toUnit)} {getUnit(toUnit)?.symbol}
                                </Text>
                            </View>
                        </View>
                    ) : (
                        <Text style={styles.placeholder}>Enter a weight to convert</Text>
                    )}
                </View>

                {/* ── Quick Reference ── */}
                <View style={styles.refCard}>
                    <Text style={styles.refTitle}>Common Equivalents</Text>
                    {[
                        { left: '1 kg', right: '2.205 lb' },
                        { left: '1 lb', right: '453.6 g' },
                        { left: '1 oz', right: '28.35 g' },
                        { left: '1 stone', right: '6.35 kg' },
                        { left: '1 metric ton', right: '1,000 kg' },
                        { left: '1 US ton', right: '907.2 kg' },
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



export default WeightConverter;