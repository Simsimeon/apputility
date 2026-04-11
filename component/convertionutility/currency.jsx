import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    Platform, ScrollView, StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Safescreen from '../../component/safeScreenArea';
import { styles } from '../../styles/currency.styles';

const CURRENCIES = [
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
    { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳' },
    { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
    { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
    { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
    { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' },
    { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
    { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰' },
    { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿' },
    { code: 'SEK', name: 'Swedish Krona', flag: '🇸🇪' },
    { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬' },
    { code: 'ZAR', name: 'South African Rand', flag: '🇿🇦' },
    // { code: 'NGN', name: 'Nigerian Naira', flag: '🇳🇬' },
];

const CurrencyConverter = () => {
    const [amount, setAmount] = useState('1');
    const [result, setResult] = useState('');
    const [fromCur, setFromCur] = useState('USD');
    const [toCur, setToCur] = useState('EUR');
    const [loading, setLoading] = useState(false);
    const [rate, setRate] = useState(null);
    const spinAnim = useRef(new Animated.Value(0)).current;


    const getFlag = (code) => CURRENCIES.find((c) => c.code === code)?.flag || '';
    const getName = (code) => CURRENCIES.find((c) => c.code === code)?.name || code;
    //  
    const convert = async (from, to, amt) => {
        if (from === to) return { converted: amt, rate: 1 };
        try {
            const response = await fetch(
                `https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`
            );
            const data = await response.json();

            if (data && data.rates) {
                const r = data.rates[to];
                return { converted: (parseFloat(amt) * r).toFixed(2), rate: r };
            }
        } catch (err) {
            console.log('Fetch error:', err);
        }
        return null;
    };

    useEffect(() => {
        const handler = setTimeout(async () => {
            if (amount === '' || isNaN(amount)) {
                setResult('');
                setRate(null);
                return;
            }

            setLoading(true);
            const data = await convert(fromCur, toCur, amount);
            if (data) {
                setResult(data.converted);
                setRate(data.rate);
            }
            setLoading(false);
        }, 500);

        return () => clearTimeout(handler);
    }, [amount, fromCur, toCur]);

    const handleSwap = () => {
        Animated.timing(spinAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
        }).start(() => {
            spinAnim.setValue(0);
        });

        const temp = fromCur;
        setFromCur(toCur);
        setToCur(temp);
    };

    const spin = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });
    const insets = useSafeAreaInsets();
    const router = useRouter();
    return (

        <Safescreen>
            <ScrollView style={styles.container}
                contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
            >
                <StatusBar barStyle="light-content" />
                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20, marginLeft: 1 }}>
                    <Ionicons name="arrow-back" size={24} color="#94A3B8" />
                </TouchableOpacity>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerIcon}>💱</Text>
                    <Text style={styles.headerTitle}>Currency Converter</Text>
                    <Text style={styles.headerSubtitle}>Real-time exchange rates</Text>
                </View>

                {/* Main Card */}
                <View style={styles.card}>
                    {/* Amount Input */}
                    <View style={styles.inputSection}>
                        <Text style={styles.inputLabel}>Amount</Text>
                        <View style={styles.inputRow}>
                            <Text style={styles.currencySymbol}>
                                {getFlag(fromCur)}
                            </Text>
                            <TextInput
                                style={styles.amountInput}
                                keyboardType="numeric"
                                value={amount}
                                onChangeText={setAmount}
                                placeholder="0.00"
                                placeholderTextColor="#6B7280"
                                selectionColor="#818CF8"
                            />
                        </View>
                    </View>

                    {/* Currency Selectors */}
                    <View style={styles.selectorsContainer}>
                        {/* From Currency */}
                        <View style={styles.selectorBlock}>
                            <Text style={styles.selectorLabel}>From</Text>
                            <View style={styles.pickerWrapper}>
                                <Text style={styles.pickerFlag}>{getFlag(fromCur)}</Text>
                                <Picker
                                    selectedValue={fromCur}
                                    onValueChange={(v) => setFromCur(v)}
                                    style={styles.picker}
                                    dropdownIconColor="#818CF8"
                                    itemStyle={styles.pickerItem}
                                >
                                    {CURRENCIES.map((c) => (
                                        <Picker.Item
                                            key={c.code}
                                            label={`${c.flag}  ${c.code} - ${c.name}`}
                                            value={c.code}
                                            color={Platform.OS === 'ios' ? '#E5E7EB' : '#1F2937'}
                                        />
                                    ))}
                                </Picker>
                            </View>
                        </View>

                        {/* Swap Button */}
                        <TouchableOpacity
                            style={styles.swapButton}
                            onPress={handleSwap}
                            activeOpacity={0.7}
                        >
                            <Animated.Text
                                style={[styles.swapIcon, { transform: [{ rotate: spin }] }]}
                            >
                                ⇅
                            </Animated.Text>
                        </TouchableOpacity>

                        {/* To Currency */}
                        <View style={styles.selectorBlock}>
                            <Text style={styles.selectorLabel}>To</Text>
                            <View style={styles.pickerWrapper}>
                                <Text style={styles.pickerFlag}>{getFlag(toCur)}</Text>
                                <Picker
                                    selectedValue={toCur}
                                    onValueChange={(v) => setToCur(v)}
                                    style={styles.picker}
                                    dropdownIconColor="#818CF8"
                                    itemStyle={styles.pickerItem}
                                >
                                    {CURRENCIES.map((c) => (
                                        <Picker.Item
                                            key={c.code}
                                            label={`${c.flag}  ${c.code} - ${c.name}`}
                                            value={c.code}
                                            color={Platform.OS === 'ios' ? '#E5E7EB' : '#1F2937'}
                                        />
                                    ))}
                                </Picker>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Result Card */}
                <View style={styles.resultCard}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#818CF8" />
                    ) : result ? (
                        <View style={styles.resultContent}>
                            <View style={styles.resultRow}>
                                <Text style={styles.resultFromFlag}>{getFlag(fromCur)}</Text>
                                <View>
                                    <Text style={styles.resultFromAmount}>
                                        {parseFloat(amount).toLocaleString()} {fromCur}
                                    </Text>
                                    <Text style={styles.resultFromName}>{getName(fromCur)}</Text>
                                </View>
                            </View>

                            <Text style={styles.resultEquals}>=</Text>

                            <View style={styles.resultRow}>
                                <Text style={styles.resultToFlag}>{getFlag(toCur)}</Text>
                                <View>
                                    <Text style={styles.resultToAmount}>
                                        {parseFloat(result).toLocaleString()} {toCur}
                                    </Text>
                                    <Text style={styles.resultToName}>{getName(toCur)}</Text>
                                </View>
                            </View>

                            {rate && (
                                <View style={styles.rateChip}>
                                    <Text style={styles.rateText}>
                                        1 {fromCur} = {rate.toFixed(4)} {toCur}
                                    </Text>
                                </View>
                            )}
                        </View>
                    ) : (
                        <Text style={styles.placeholderText}>
                            Enter an amount to convert
                        </Text>
                    )}
                </View>

            </ScrollView>
        </Safescreen>

    );
};


export default CurrencyConverter;