import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

// Generate calendar days for a given month
const generateCalendarDays = (year: number, month: number) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days: (number | null)[] = [];

    // Add empty slots for days before the first day
    for (let i = 0; i < firstDay; i++) {
        days.push(null);
    }

    // Add the actual days
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i);
    }

    return days;
};

// Mock pricing data (weekday vs weekend)
const getPrice = (day: number, month: number, year: number) => {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    return isWeekend ? 3773 : 1896;
};

export const HostCalendarScreen = () => {
    const today = new Date();
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [blockedDates, setBlockedDates] = useState<string[]>(['2026-0-15', '2026-0-16', '2026-0-17']); // Format: YYYY-M-D

    const calendarDays = useMemo(() =>
        generateCalendarDays(currentYear, currentMonth),
        [currentYear, currentMonth]
    );

    const monthName = MONTHS[currentMonth];

    const getDateKey = (day: number) => `${currentYear}-${currentMonth}-${day}`;

    const isBlocked = (day: number) => blockedDates.includes(getDateKey(day));

    const isPastDate = (day: number) => {
        const date = new Date(currentYear, currentMonth, day);
        const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        return date < todayStart;
    };

    const goToPreviousMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
        setSelectedDate(null);
    };

    const goToNextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
        setSelectedDate(null);
    };

    const handleBlockDate = () => {
        if (!selectedDate) return;

        const dateKey = getDateKey(selectedDate);
        if (!blockedDates.includes(dateKey)) {
            setBlockedDates([...blockedDates, dateKey]);
            Alert.alert("Date Blocked", `${selectedDate} ${monthName} has been blocked.`);
        }
    };

    const handleUnblockDate = () => {
        if (!selectedDate) return;

        const dateKey = getDateKey(selectedDate);
        if (blockedDates.includes(dateKey)) {
            setBlockedDates(blockedDates.filter(d => d !== dateKey));
            Alert.alert("Date Unblocked", `${selectedDate} ${monthName} is now available.`);
        }
    };

    const selectedDateIsBlocked = selectedDate ? isBlocked(selectedDate) : false;
    const selectedDateIsPast = selectedDate ? isPastDate(selectedDate) : false;

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Calendar</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Month Navigation */}
                <View style={styles.monthNavigation}>
                    <TouchableOpacity
                        style={styles.navButton}
                        onPress={goToPreviousMonth}
                    >
                        <Ionicons name="chevron-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.monthTitle}>{monthName} {currentYear}</Text>
                    <TouchableOpacity
                        style={styles.navButton}
                        onPress={goToNextMonth}
                    >
                        <Ionicons name="chevron-forward" size={24} color="#333" />
                    </TouchableOpacity>
                </View>

                {/* Calendar Grid */}
                <View style={styles.calendarContainer}>
                    {/* Day Headers */}
                    <View style={styles.dayHeaders}>
                        {DAYS.map((day, index) => (
                            <View key={index} style={styles.dayHeaderCell}>
                                <Text style={styles.dayHeaderText}>{day}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Calendar Days */}
                    <View style={styles.daysGrid}>
                        {calendarDays.map((day, index) => {
                            const isSelected = day === selectedDate;
                            const blocked = day !== null && isBlocked(day);
                            const past = day !== null && isPastDate(day);

                            return (
                                <TouchableOpacity
                                    key={index}
                                    style={[
                                        styles.dayCell,
                                        isSelected && styles.dayCellSelected,
                                        blocked && styles.dayCellBlocked,
                                        past && styles.dayCellPast,
                                    ]}
                                    onPress={() => day && !past && setSelectedDate(day)}
                                    disabled={!day || past}
                                >
                                    {day && (
                                        <>
                                            <Text style={[
                                                styles.dayNumber,
                                                isSelected && styles.dayNumberSelected,
                                                blocked && styles.dayNumberBlocked,
                                                past && styles.dayNumberPast,
                                            ]}>
                                                {day}
                                            </Text>
                                            <Text style={[
                                                styles.dayPrice,
                                                isSelected && styles.dayPriceSelected,
                                                blocked && styles.dayPriceBlocked,
                                                past && styles.dayPricePast,
                                            ]}>
                                                ₹{getPrice(day, currentMonth, currentYear).toLocaleString()}
                                            </Text>
                                        </>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                {/* Selected Date Actions */}
                {selectedDate && (
                    <View style={styles.actionPanel}>
                        <View style={styles.selectedDateInfo}>
                            <Text style={styles.selectedDateLabel}>Selected Date</Text>
                            <Text style={styles.selectedDateValue}>
                                {selectedDate} {monthName} {currentYear}
                            </Text>
                            <View style={[
                                styles.statusChip,
                                selectedDateIsBlocked ? styles.statusBlocked : styles.statusAvailable
                            ]}>
                                <Text style={[
                                    styles.statusText,
                                    selectedDateIsBlocked ? styles.statusTextBlocked : styles.statusTextAvailable
                                ]}>
                                    {selectedDateIsBlocked ? 'Blocked' : 'Available'}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.actionButtons}>
                            {selectedDateIsBlocked ? (
                                <TouchableOpacity
                                    style={styles.unblockButton}
                                    onPress={handleUnblockDate}
                                >
                                    <Ionicons name="checkmark-circle" size={20} color="#16A34A" />
                                    <Text style={styles.unblockButtonText}>Make Available</Text>
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity
                                    style={styles.blockButton}
                                    onPress={handleBlockDate}
                                >
                                    <Ionicons name="close-circle" size={20} color="#fff" />
                                    <Text style={styles.blockButtonText}>Block Date</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                )}

                {/* Legend */}
                <View style={styles.legendContainer}>
                    <Text style={styles.legendTitle}>Legend</Text>
                    <View style={styles.legendRow}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.legendAvailable]} />
                            <Text style={styles.legendText}>Available</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.legendBlocked]} />
                            <Text style={styles.legendText}>Blocked</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.legendPast]} />
                            <Text style={styles.legendText}>Past</Text>
                        </View>
                    </View>
                </View>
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
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        ...Typography.get(24, '700'),
        color: '#333',
    },
    content: {
        flex: 1,
    },
    monthNavigation: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
    },
    navButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    monthTitle: {
        ...Typography.get(20, '600'),
        color: '#333',
    },
    calendarContainer: {
        backgroundColor: '#fff',
        padding: 16,
        marginTop: 1,
    },
    dayHeaders: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    dayHeaderCell: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 8,
    },
    dayHeaderText: {
        ...Typography.get(12, '600'),
        color: '#666',
    },
    daysGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    dayCell: {
        width: '14.28%',
        aspectRatio: 0.9,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 4,
        borderRadius: 12,
    },
    dayCellSelected: {
        backgroundColor: '#1a1a1a',
    },
    dayCellBlocked: {
        backgroundColor: '#FEE2E2',
    },
    dayCellPast: {
        opacity: 0.4,
    },
    dayNumber: {
        ...Typography.get(14, '500'),
        color: '#333',
    },
    dayNumberSelected: {
        color: '#fff',
    },
    dayNumberBlocked: {
        color: '#DC2626',
        textDecorationLine: 'line-through',
    },
    dayNumberPast: {
        color: '#999',
    },
    dayPrice: {
        ...Typography.get(9, '400'),
        color: '#999',
        marginTop: 2,
    },
    dayPriceSelected: {
        color: 'rgba(255,255,255,0.7)',
    },
    dayPriceBlocked: {
        color: '#DC2626',
    },
    dayPricePast: {
        color: '#ccc',
    },
    actionPanel: {
        margin: 16,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    selectedDateInfo: {
        alignItems: 'center',
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    selectedDateLabel: {
        ...Typography.get(12),
        color: '#666',
        marginBottom: 4,
    },
    selectedDateValue: {
        ...Typography.get(18, '600'),
        color: '#333',
        marginBottom: 8,
    },
    statusChip: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusAvailable: {
        backgroundColor: '#DCFCE7',
    },
    statusBlocked: {
        backgroundColor: '#FEE2E2',
    },
    statusText: {
        ...Typography.get(12, '600'),
    },
    statusTextAvailable: {
        color: '#16A34A',
    },
    statusTextBlocked: {
        color: '#DC2626',
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    blockButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#DC2626',
        paddingVertical: 14,
        borderRadius: 12,
        gap: 8,
    },
    blockButtonText: {
        ...Typography.get(14, '600'),
        color: '#fff',
    },
    unblockButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#DCFCE7',
        paddingVertical: 14,
        borderRadius: 12,
        gap: 8,
    },
    unblockButtonText: {
        ...Typography.get(14, '600'),
        color: '#16A34A',
    },
    legendContainer: {
        margin: 16,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
    },
    legendTitle: {
        ...Typography.get(14, '600'),
        color: '#333',
        marginBottom: 12,
    },
    legendRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    legendDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    legendAvailable: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    legendBlocked: {
        backgroundColor: '#FEE2E2',
    },
    legendPast: {
        backgroundColor: '#f0f0f0',
    },
    legendText: {
        ...Typography.get(12),
        color: '#666',
    },
});

export default HostCalendarScreen;
