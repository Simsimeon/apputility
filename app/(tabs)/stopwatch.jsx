import { Ionicons } from '@expo/vector-icons';
import { useCallback, useRef, useState } from 'react';
import {
    FlatList,
    StatusBar,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Safescreen from '../../component/safeScreenArea';
import { styles } from '../../styles/stopwatch.styles';

const pad = (n, d = 2) => String(n).padStart(d, '0');

const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return { minutes: pad(minutes), seconds: pad(seconds), cs: pad(centiseconds) };
};

const formatLapDelta = (ms) => {
    const { minutes, seconds, cs } = formatTime(ms);
    return `${minutes}:${seconds}.${cs}`;
};

const Stopwatch = () => {
    const [elapsed, setElapsed] = useState(0);
    const [running, setRunning] = useState(false);
    const [laps, setLaps] = useState([]);
    const intervalRef = useRef(null);
    const startTimeRef = useRef(0);
    const accumulatedRef = useRef(0);
    const insets = useSafeAreaInsets();

    const start = useCallback(() => {
        startTimeRef.current = Date.now();
        intervalRef.current = setInterval(() => {
            setElapsed(accumulatedRef.current + (Date.now() - startTimeRef.current));
        }, 16); // ~60fps
        setRunning(true);
    }, []);

    const stop = useCallback(() => {
        clearInterval(intervalRef.current);
        accumulatedRef.current += Date.now() - startTimeRef.current;
        setRunning(false);
    }, []);

    const reset = useCallback(() => {
        clearInterval(intervalRef.current);
        accumulatedRef.current = 0;
        startTimeRef.current = 0;
        setElapsed(0);
        setRunning(false);
        setLaps([]);
    }, []);

    const lap = useCallback(() => {
        const currentTotal = accumulatedRef.current + (Date.now() - startTimeRef.current);
        const prevTotal = laps.length > 0 ? laps.reduce((sum, l) => sum + l.delta, 0) : 0;
        const delta = currentTotal - prevTotal;
        setLaps((prev) => [{ id: prev.length + 1, delta, total: currentTotal }, ...prev]);
    }, [laps]);

    const { minutes, seconds, cs } = formatTime(elapsed);

    // Find best / worst lap for highlighting
    const bestLap = laps.length > 1
        ? Math.min(...laps.map((l) => l.delta))
        : null;
    const worstLap = laps.length > 1
        ? Math.max(...laps.map((l) => l.delta))
        : null;

    return (
        <Safescreen>
            <View style={styles.container}>
                <StatusBar barStyle="light-content" />

                {/* ── Header ── */}
                <View style={styles.header}>
                    <Text style={styles.headerIcon}>⏱️</Text>
                    <Text style={styles.headerTitle}>Stopwatch</Text>
                </View>

                {/* ── Time Display ── */}
                <View style={styles.timeContainer}>
                    <View style={styles.timeRing}>
                        <View style={styles.timeInner}>
                            <View style={styles.timeRow}>
                                <Text style={styles.timeDigit}>{minutes}</Text>
                                <Text style={styles.timeSep}>:</Text>
                                <Text style={styles.timeDigit}>{seconds}</Text>
                                <Text style={styles.timeSep}>.</Text>
                                <Text style={styles.timeCs}>{cs}</Text>
                            </View>
                            <Text style={styles.timeLabel}>
                                {running ? 'Running' : elapsed > 0 ? 'Paused' : 'Ready'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* ── Controls ── */}
                <View style={styles.controls}>
                    {/* Left button: Reset / Lap */}
                    {elapsed > 0 ? (
                        <TouchableOpacity
                            style={[styles.controlBtn, styles.secondaryBtn]}
                            onPress={running ? lap : reset}
                            activeOpacity={0.7}
                        >
                            <Ionicons
                                name={running ? 'flag-outline' : 'refresh-outline'}
                                size={22}
                                color="#94A3B8"
                            />
                            <Text style={styles.secondaryBtnText}>
                                {running ? 'Lap' : 'Reset'}
                            </Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.controlBtnPlaceholder} />
                    )}

                    {/* Center button: Start / Stop */}
                    <TouchableOpacity
                        style={[
                            styles.controlBtn,
                            styles.primaryBtn,
                            running ? styles.stopBtn : styles.startBtn,
                        ]}
                        onPress={running ? stop : start}
                        activeOpacity={0.7}
                    >
                        <Ionicons
                            name={running ? 'pause' : 'play'}
                            size={32}
                            color="#FFFFFF"
                        />
                    </TouchableOpacity>

                    {/* Right placeholder for symmetry */}
                    {elapsed > 0 && !running ? (
                        <TouchableOpacity
                            style={[styles.controlBtn, styles.secondaryBtn]}
                            onPress={start}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="play-outline" size={22} color="#94A3B8" />
                            <Text style={styles.secondaryBtnText}>Resume</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.controlBtnPlaceholder} />
                    )}
                </View>

                {/* ── Laps ── */}
                {laps.length > 0 && (
                    <View style={styles.lapsContainer}>
                        <Text style={styles.lapsTitle}>Laps</Text>
                        <FlatList
                            data={laps}
                            keyExtractor={(item) => item.id.toString()}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
                            renderItem={({ item }) => {
                                const isBest = laps.length > 1 && item.delta === bestLap;
                                const isWorst = laps.length > 1 && item.delta === worstLap;
                                return (
                                    <View
                                        style={[
                                            styles.lapRow,
                                            isBest && styles.lapRowBest,
                                            isWorst && styles.lapRowWorst,
                                        ]}
                                    >
                                        <View style={styles.lapNumWrap}>
                                            <Text style={[styles.lapNum, isBest && styles.lapTextBest, isWorst && styles.lapTextWorst]}>
                                                {pad(item.id)}
                                            </Text>
                                        </View>
                                        <Text style={[styles.lapDelta, isBest && styles.lapTextBest, isWorst && styles.lapTextWorst]}>
                                            {formatLapDelta(item.delta)}
                                        </Text>
                                        <Text style={styles.lapTotal}>
                                            {formatLapDelta(item.total)}
                                        </Text>
                                    </View>
                                );
                            }}
                        />
                    </View>
                )}
            </View>
        </Safescreen>
    );
};



export default Stopwatch;