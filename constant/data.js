export const CURRENCIES = [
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
export const STORAGE_KEY = '@todo_app_tasks';
export const UNITS = [
    { key: 'mm', label: 'Millimeter', symbol: 'mm', toMeters: 0.001 },
    { key: 'cm', label: 'Centimeter', symbol: 'cm', toMeters: 0.01 },
    { key: 'm', label: 'Meter', symbol: 'm', toMeters: 1 },
    { key: 'km', label: 'Kilometer', symbol: 'km', toMeters: 1000 },
    { key: 'in', label: 'Inch', symbol: 'in', toMeters: 0.0254 },
    { key: 'ft', label: 'Foot', symbol: 'ft', toMeters: 0.3048 },
    { key: 'yd', label: 'Yard', symbol: 'yd', toMeters: 0.9144 },
    { key: 'mi', label: 'Mile', symbol: 'mi', toMeters: 1609.344 },
];
export const TempUNITS = [
    { key: 'celsius', label: 'Celsius', symbol: '°C', icon: '🌡️' },
    { key: 'fahrenheit', label: 'Fahrenheit', symbol: '°F', icon: '🔥' },
    { key: 'kelvin', label: 'Kelvin', symbol: 'K', icon: '❄️' },
];
export const WeightUNITS = [
    { key: 'kg', label: 'Kilogram', symbol: 'kg', toKg: 1 },
    { key: 'g', label: 'Gram', symbol: 'g', toKg: 0.001 },
    { key: 'mg', label: 'Milligram', symbol: 'mg', toKg: 0.000001 },
    { key: 't', label: 'Metric Ton', symbol: 't', toKg: 1000 },
    { key: 'lb', label: 'Pound', symbol: 'lb', toKg: 0.45359237 },
    { key: 'oz', label: 'Ounce', symbol: 'oz', toKg: 0.0283495 },
    { key: 'st', label: 'Stone', symbol: 'st', toKg: 6.35029 },
    { key: 'ton', label: 'US Ton', symbol: 'ton', toKg: 907.18474 },
];
export const COLORS = [
    '#818CF8', // indigo
    '#FB923C', // orange
    '#22D3EE', // cyan
    '#A78BFA', // purple
    '#4ADE80', // green
    '#F472B6', // pink
    '#FBBF24', // amber
    '#F87171', // red
];