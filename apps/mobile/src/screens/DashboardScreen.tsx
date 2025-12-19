import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Typography } from '../constants/typography';
import { Ionicons } from '@expo/vector-icons';
import { Svg, Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');

// --- Mock Data Generators ---
const PERIODS = ['This Month', '6 Months', '1 Year'];

const generateData = (period: string, type: 'revenue' | 'bookings' | 'cancellations') => {
    if (period === 'This Month') {
        const labels = ['1', '5', '10', '15', '20', '25', '30'];
        const data = type === 'revenue'
            ? [12000, 15000, 8000, 22000, 18000, 25000, 30000]
            : type === 'bookings' ? [2, 3, 1, 4, 3, 5, 2] : [0, 1, 0, 0, 0, 0, 0];
        return { labels, data };
    } else if (period === '6 Months') {
        const labels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const data = type === 'revenue'
            ? [150000, 180000, 120000, 200000, 250000, 300000]
            : type === 'bookings' ? [15, 18, 12, 20, 25, 30] : [1, 2, 0, 1, 0, 1];
        return { labels, data };
    } else { // 1 Year
        const labels = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov']; // Abbreviated
        const data = type === 'revenue'
            ? [100000, 120000, 110000, 150000, 180000, 220000]
            : type === 'bookings' ? [10, 12, 11, 15, 18, 22] : [2, 1, 3, 1, 2, 4];
        return { labels, data };
    }
};

// --- Smooth Chart Component ---
const SmoothLineChart = ({ data, labels, color, onPress }: { data: number[]; labels: string[]; color: string, onPress?: () => void }) => {
    const height = 180;
    const chartHeight = height - 40;
    const chartWidth = width - 72; // Padding
    const horizontalStep = chartWidth / (data.length - 1);
    const max = Math.max(...data, 1);

    const points = data.map((val, index) => {
        const x = index * horizontalStep;
        const y = chartHeight - ((val / max) * chartHeight);
        return { x, y };
    });

    const pathData = points.reduce((acc, point, i, a) => {
        if (i === 0) return `M ${point.x},${point.y}`;
        const prev = a[i - 1];
        const current = point;
        const cp1x = prev.x + (current.x - prev.x) / 3;
        const cp1y = prev.y;
        const cp2x = current.x - (current.x - prev.x) / 3;
        const cp2y = current.y;
        return `${acc} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${current.x},${current.y}`;
    }, '');

    const areaPath = `${pathData} L ${points[points.length - 1].x},${chartHeight} L ${points[0].x},${chartHeight} Z`;

    return (
        <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
            <View style={{ marginBottom: 10, alignItems: 'center' }}>
                <Svg width={chartWidth} height={height}>
                    <Defs>
                        <LinearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0" stopColor={color} stopOpacity="0.2" />
                            <Stop offset="1" stopColor={color} stopOpacity="0" />
                        </LinearGradient>
                    </Defs>

                    {/* Grid */}
                    <Path d={`M 0,${chartHeight} L ${chartWidth},${chartHeight}`} stroke="#eee" strokeWidth="1" />
                    <Path d={`M 0,${chartHeight / 2} L ${chartWidth},${chartHeight / 2}`} stroke="#eee" strokeWidth="1" strokeDasharray="4,4" />

                    <Path d={areaPath} fill={`url(#gradient-${color})`} />
                    <Path d={pathData} stroke={color} strokeWidth="3" fill="none" />

                    {points.map((p, i) => (
                        <Circle key={i} cx={p.x} cy={p.y} r="4" fill="#fff" stroke={color} strokeWidth="2" />
                    ))}
                </Svg>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: chartWidth, marginTop: 4 }}>
                    {labels.map((l, i) => (
                        <Text key={i} style={{ ...Typography.get(10), color: '#999', width: 30, textAlign: 'center' }}>{l}</Text>
                    ))}
                </View>
            </View>
        </TouchableOpacity>
    );
};

export const DashboardScreen = () => {
    const navigation = useNavigation<any>();
    const [selectedPeriod, setSelectedPeriod] = useState(PERIODS[0]);
    const [isVerified, setIsVerified] = useState(false);

    const revenue = useMemo(() => generateData(selectedPeriod, 'revenue'), [selectedPeriod]);
    const bookings = useMemo(() => generateData(selectedPeriod, 'bookings'), [selectedPeriod]);
    const cancellations = useMemo(() => generateData(selectedPeriod, 'cancellations'), [selectedPeriod]);

    const handleChartPress = (title: string, data: any, color: string) => {
        navigation.navigate('GraphDetails', {
            title,
            data: data.data,
            labels: data.labels,
            color,
            period: selectedPeriod
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <View style={styles.propertySelector}>
                    <Ionicons name="home" size={16} color="#FF385C" />
                    <Text style={styles.propertyText}>Sunny Villa</Text>
                    <Ionicons name="chevron-down" size={14} color="#666" />
                </View>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.mainTitle}>Dashboard</Text>

                {/* Filters */}
                <View style={styles.filterContainer}>
                    {PERIODS.map((p) => (
                        <TouchableOpacity
                            key={p}
                            style={[styles.filterPill, selectedPeriod === p && styles.filterPillActive]}
                            onPress={() => setSelectedPeriod(p)}
                        >
                            <Text style={[styles.filterText, selectedPeriod === p && styles.filterTextActive]}>{p}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Revenue Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={[styles.iconBox, { backgroundColor: '#E8F5E9' }]}>
                                <Ionicons name="cash-outline" size={18} color="#4CAF50" />
                            </View>
                            <Text style={styles.sectionTitle}>Revenue</Text>
                        </View>
                        <Text style={styles.sectionValue}>₹{revenue.data[revenue.data.length - 1].toLocaleString()}</Text>
                    </View>
                    <Text style={styles.sectionSub}>Based on {selectedPeriod.toLowerCase()} data</Text>

                    <SmoothLineChart
                        data={revenue.data}
                        labels={revenue.labels}
                        color="#4CAF50"
                        onPress={() => handleChartPress('Revenue', revenue, '#4CAF50')}
                    />

                    {/* Boost Moved Here */}
                    <TouchableOpacity
                        style={styles.boostButton}
                        onPress={() => navigation.navigate('BoostListing')}
                    >
                        <Ionicons name="rocket-outline" size={20} color="#fff" />
                        <Text style={styles.boostButtonText}>Boost Property</Text>
                    </TouchableOpacity>
                </View>

                {/* Bookings Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={[styles.iconBox, { backgroundColor: '#E3F2FD' }]}>
                                <Ionicons name="calendar-outline" size={18} color="#2196F3" />
                            </View>
                            <Text style={styles.sectionTitle}>Bookings</Text>
                        </View>
                        <Text style={styles.sectionValue}>{bookings.data.reduce((a, b) => a + b, 0)}</Text>
                    </View>

                    <SmoothLineChart
                        data={bookings.data}
                        labels={bookings.labels}
                        color="#2196F3"
                        onPress={() => handleChartPress('Bookings', bookings, '#2196F3')}
                    />

                    {/* Verification Moved Here */}
                    {!isVerified && (
                        <View style={styles.unverifiedBox}>
                            <View style={styles.unverifiedHeader}>
                                <Ionicons name="shield-checkmark-outline" size={20} color="#FF9800" />
                                <Text style={styles.unverifiedTitle}>Get Verified Badge</Text>
                            </View>
                            <Text style={styles.unverifiedText}>
                                Verified properties get 3x more bookings.
                            </Text>
                            <TouchableOpacity
                                style={styles.verifyButton}
                                onPress={() => navigation.navigate('VerifyProperty')}
                            >
                                <Text style={styles.verifyButtonText}>Verify Now</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* Cancellations Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={[styles.iconBox, { backgroundColor: '#FFEBEE' }]}>
                                <Ionicons name="close-circle-outline" size={18} color="#F44336" />
                            </View>
                            <Text style={styles.sectionTitle}>Cancellations</Text>
                        </View>
                        <Text style={[styles.sectionValue, { color: '#F44336' }]}>
                            {cancellations.data.reduce((a, b) => a + b, 0)}
                        </Text>
                    </View>
                    <SmoothLineChart
                        data={cancellations.data}
                        labels={cancellations.labels}
                        color="#F44336"
                        onPress={() => handleChartPress('Cancellations', cancellations, '#F44336')}
                    />
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
        backgroundColor: '#fff',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: '#f5f5f5',
    },
    propertySelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF0F3',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    propertyText: {
        ...Typography.get(14, '600'),
        color: '#333',
        marginHorizontal: 8,
    },
    content: {
        padding: 20,
    },
    mainTitle: {
        ...Typography.get(28, 'bold'),
        color: '#333',
        marginBottom: 20,
    },
    filterContainer: {
        flexDirection: 'row',
        marginBottom: 24,
        backgroundColor: '#eee',
        padding: 4,
        borderRadius: 12,
    },
    filterPill: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderRadius: 10,
    },
    filterPillActive: {
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    filterText: {
        ...Typography.get(12, '600'),
        color: '#999',
    },
    filterTextActive: {
        color: '#333',
    },
    section: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    iconBox: {
        width: 32,
        height: 32,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    sectionTitle: {
        ...Typography.get(16, 'bold'),
        color: '#333',
    },
    sectionValue: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    sectionSub: {
        ...Typography.get(12),
        color: '#999',
        marginBottom: 16,
        marginLeft: 42, // Align with title
    },
    // Boost Button
    boostButton: {
        flexDirection: 'row',
        backgroundColor: '#FF385C',
        paddingVertical: 14,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    boostButtonText: {
        ...Typography.get(14, 'bold'),
        color: '#fff',
        marginLeft: 8,
    },
    // Verification
    unverifiedBox: {
        backgroundColor: '#FFF8E1',
        borderRadius: 12,
        padding: 16,
        marginTop: 10,
    },
    unverifiedHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    unverifiedTitle: {
        ...Typography.get(14, 'bold'),
        color: '#FF9800',
        marginLeft: 8,
    },
    unverifiedText: {
        ...Typography.get(12),
        color: '#666',
        marginBottom: 12,
        lineHeight: 18,
    },
    verifyButton: {
        backgroundColor: '#FF9800',
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    verifyButtonText: {
        ...Typography.get(12, 'bold'),
        color: '#fff',
    },
});
