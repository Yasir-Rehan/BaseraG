import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Svg, Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');

// Reusing SmoothLineChart logic but larger
const DetailLineChart = ({ data, labels, color, height = 250 }: { data: number[]; labels: string[]; color: string; height?: number }) => {
    const max = Math.max(...data, 1);

    // Chart Dimensions
    const chartHeight = height - 40;
    const chartWidth = width - 40;
    const horizontalStep = chartWidth / (data.length - 1);

    const points = data.map((val, index) => {
        const x = index * horizontalStep;
        const y = chartHeight - ((val / max) * chartHeight);
        return { x, y, val };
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
        <View style={{ alignItems: 'center', marginVertical: 20 }}>
            <Svg width={chartWidth} height={height}>
                <Defs>
                    <LinearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor={color} stopOpacity="0.3" />
                        <Stop offset="1" stopColor={color} stopOpacity="0" />
                    </LinearGradient>
                </Defs>

                {/* Horizontal Grid Lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((p, i) => (
                    <Path key={i} d={`M 0,${chartHeight * p} L ${chartWidth},${chartHeight * p}`} stroke="#eee" strokeWidth="1" strokeDasharray="4,4" />
                ))}

                <Path d={areaPath} fill={`url(#gradient-${color})`} />
                <Path d={pathData} stroke={color} strokeWidth="4" fill="none" />

                {points.map((p, i) => (
                    <Circle key={i} cx={p.x} cy={p.y} r="6" fill="#fff" stroke={color} strokeWidth="3" />
                ))}
            </Svg>
            {/* X-Axis Labels */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: chartWidth, marginTop: 10 }}>
                {labels.map((l, i) => (
                    <Text key={i} style={{ ...Typography.get(12), color: '#999', width: 40, textAlign: 'center' }}>{l}</Text>
                ))}
            </View>
        </View>
    );
};

export const GraphDetailsScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { title, data, labels, color, period } = route.params || {};

    // Fallback if accessed directly
    const chartData = data || [0, 0, 0];
    const chartLabels = labels || ['-', '-', '-'];
    const chartColor = color || '#333';
    const chartTitle = title || 'Details';

    const renderList = () => {
        return chartLabels.map((label: string, index: number) => (
            <View key={index} style={styles.listItem}>
                <View style={styles.listLeft}>
                    <View style={[styles.dot, { backgroundColor: chartColor }]} />
                    <Text style={styles.listLabel}>{label}</Text>
                </View>
                <Text style={styles.listValue}>
                    {chartTitle === 'Revenue' ? '₹' : ''}
                    {chartData[index]?.toLocaleString()}
                </Text>
            </View>
        ));
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{chartTitle} Details</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.timeTag}>
                    <Text style={styles.timeTagText}>{period || 'Last 7 Days'}</Text>
                </View>

                <DetailLineChart data={chartData} labels={chartLabels} color={chartColor} />

                <View style={styles.listContainer}>
                    <Text style={styles.listHeader}>Breakdown</Text>
                    {renderList()}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: '#f8f9fa',
    },
    headerTitle: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    content: {
        padding: 20,
    },
    timeTag: {
        alignSelf: 'center',
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 10,
    },
    timeTagText: {
        ...Typography.get(14, '600'),
        color: '#666',
    },
    listContainer: {
        marginTop: 20,
    },
    listHeader: {
        ...Typography.get(18, 'bold'),
        color: '#333',
        marginBottom: 16,
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
    },
    listLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 12,
    },
    listLabel: {
        ...Typography.get(16),
        color: '#333',
    },
    listValue: {
        ...Typography.get(16, 'bold'),
        color: '#333',
    },
});
