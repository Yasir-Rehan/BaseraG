import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Typography } from '../constants/typography';
import { FARMHOUSES } from '../types/farmhouse';
import { BookingModal } from '../components/BookingModal';

// Mock Bookings Data
const UPCOMING_BOOKINGS: Booking[] = [
    { id: '1', propertyId: '1', date: '12 Dec - 14 Dec', checkIn: '10:00 AM', status: 'Confirmed' },
    { id: '2', propertyId: '3', date: '25 Dec - 26 Dec', checkIn: '02:00 PM', status: 'Pending' },
];

const COMPLETED_BOOKINGS: Booking[] = [
    { id: '3', propertyId: '2', date: '10 Nov - 12 Nov', checkIn: '11:00 AM', status: 'Completed' },
    { id: '4', propertyId: '4', date: '01 Oct - 03 Oct', checkIn: '09:00 AM', status: 'Completed' },
];

type BookingStatus = 'Confirmed' | 'Pending' | 'Completed';

interface Booking {
    id: string;
    propertyId: string;
    date: string;
    checkIn: string;
    status: BookingStatus;
}

export const MyBookingsScreen = () => {
    const navigation = useNavigation();
    const [isHostMode, setIsHostMode] = useState(false);
    const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [blockedDates, setBlockedDates] = useState<Set<string>>(new Set());

    // Booking Modal State for Host
    const [isBlockModalVisible, setIsBlockModalVisible] = useState(false);
    const [blockInitialDate, setBlockInitialDate] = useState<Date>(new Date());

    // Memoize bookings data
    const currentBookings = useMemo(() =>
        activeTab === 'upcoming' ? UPCOMING_BOOKINGS : COMPLETED_BOOKINGS,
        [activeTab]
    );

    // Booking Item Component
    const renderBookingItem = useCallback(({ item }: { item: Booking }) => {
        const property = FARMHOUSES.find(p => p.id === item.propertyId);
        if (!property) return null;

        return (
            <View style={styles.bookingCard}>
                <View style={[
                    styles.statusBadge,
                    item.status === 'Confirmed' && styles.statusConfirmed,
                    item.status === 'Pending' && styles.statusPending,
                    item.status === 'Completed' && styles.statusCompleted
                ]}>
                    <Text style={[
                        styles.statusText,
                        item.status === 'Confirmed' && styles.textConfirmed,
                        item.status === 'Pending' && styles.textPending,
                        item.status === 'Completed' && styles.textCompleted
                    ]}>
                        {item.status}
                    </Text>
                </View>
                <Text style={styles.bookingTitle}>{property.name}</Text>
                <View style={styles.bookingDetailsRow}>
                    <View style={styles.bookingDetailItem}>
                        <Ionicons name="calendar-outline" size={16} color="#666" />
                        <Text style={styles.bookingDate}> {item.date}</Text>
                    </View>
                    <View style={styles.bookingDetailItem}>
                        <Ionicons name="time-outline" size={16} color="#666" />
                        <Text style={styles.bookingCheckIn}> {item.checkIn}</Text>
                    </View>
                </View>
                <View style={styles.bookingLocationRow}>
                    <Ionicons name="location-outline" size={16} color="#999" />
                    <Text style={styles.bookingLocation}> {property.location}</Text>
                </View>
            </View>
        );
    }, []);

    // Calendar helpers
    const { year, month, daysInMonth, firstDay } = useMemo(() => {
        const y = currentMonth.getFullYear();
        const m = currentMonth.getMonth();
        return {
            year: y,
            month: m,
            daysInMonth: new Date(y, m + 1, 0).getDate(),
            firstDay: new Date(y, m, 1).getDay()
        };
    }, [currentMonth]);

    const handleDatePress = useCallback((dateStr: string, dateObj: Date) => {
        if (blockedDates.has(dateStr)) {
            Alert.alert(
                "Unblock Date",
                `Are you sure you want to unblock ${dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}?`,
                [
                    { text: "Cancel", style: "cancel" },
                    {
                        text: "Unblock",
                        style: 'destructive',
                        onPress: () => {
                            setBlockedDates(prev => {
                                const newSet = new Set(prev);
                                newSet.delete(dateStr);
                                return newSet;
                            });
                        }
                    }
                ]
            );
        } else {
            setBlockInitialDate(dateObj);
            setIsBlockModalVisible(true);
        }
    }, [blockedDates]);

    // Calendar Component (Host View)
    const renderCalendar = () => {
        const days = [];

        // Empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            days.push(<View key={`empty-${i}`} style={styles.calendarDay} />);
        }

        // Days of the month
        for (let i = 1; i <= daysInMonth; i++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            const dateObj = new Date(year, month, i);
            const isBlocked = blockedDates.has(dateStr);
            const isPast = dateObj < new Date(new Date().setHours(0, 0, 0, 0));

            days.push(
                <TouchableOpacity
                    key={i}
                    style={[
                        styles.calendarDay,
                        isBlocked && styles.calendarDayBlocked,
                        isPast && styles.calendarDayPast
                    ]}
                    onPress={() => !isPast && handleDatePress(dateStr, dateObj)}
                    disabled={isPast}
                    activeOpacity={0.7}
                >
                    <Text style={[
                        styles.dayText,
                        isBlocked && styles.dayTextBlocked,
                        isPast && styles.dayTextPast
                    ]}>
                        {i}
                    </Text>
                    {isBlocked && <View style={styles.blockedDot} />}
                </TouchableOpacity>
            );
        }

        return (
            <View style={styles.calendarContainer}>
                <View style={styles.propertyHeader}>
                    <Text style={styles.propertyLabel}>Managing:</Text>
                    <Text style={styles.propertyName}>Green Valley Farmhouse</Text>
                    <TouchableOpacity activeOpacity={0.7}>
                        <Text style={styles.changeLink}>Change</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.calendarHeader}>
                    <TouchableOpacity
                        onPress={() => setCurrentMonth(new Date(year, month - 1, 1))}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="chevron-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.monthTitle}>
                        {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </Text>
                    <TouchableOpacity
                        onPress={() => setCurrentMonth(new Date(year, month + 1, 1))}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="chevron-forward" size={24} color="#333" />
                    </TouchableOpacity>
                </View>

                <View style={styles.weekRow}>
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                        <Text key={index} style={styles.weekDayText}>{day}</Text>
                    ))}
                </View>

                <View style={styles.daysGrid}>
                    {days}
                </View>

                <Text style={styles.calendarHint}>
                    Tap a date to block time slots. Past dates cannot be modified.
                </Text>
            </View>
        );
    };

    const handleBlockConfirm = useCallback((date: Date, time: string, duration: number) => {
        const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

        setBlockedDates(prev => new Set(prev).add(dateStr));
        Alert.alert(
            "Blocked!",
            `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} is blocked for ${duration}h starting at ${time}.`
        );
        setIsBlockModalVisible(false);
    }, []);

    const handleGoBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    const handleTabChange = useCallback((tab: 'upcoming' | 'completed') => {
        setActiveTab(tab);
    }, []);

    const keyExtractor = useCallback((item: Booking) => item.id, []);

    const ListEmptyComponent = useMemo(() => (
        <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={48} color="#ccc" />
            <Text style={styles.emptyText}>No {activeTab} bookings found.</Text>
        </View>
    ), [activeTab]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity
                        onPress={handleGoBack}
                        style={styles.backButton}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="arrow-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>
                        {isHostMode ? 'Manage Availability' : 'My Bookings'}
                    </Text>
                </View>
                <View style={styles.modeSwitch}>
                    <Text style={styles.modeLabel}>{isHostMode ? 'Host' : 'Guest'}</Text>
                    <Switch
                        value={isHostMode}
                        onValueChange={setIsHostMode}
                        trackColor={{ false: '#767577', true: '#FF385C' }}
                        thumbColor={'#f4f3f4'}
                    />
                </View>
            </View>

            {isHostMode ? (
                <ScrollView
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    {renderCalendar()}

                    {/* Dashboard Shortcut */}
                    <TouchableOpacity
                        style={styles.dashboardButton}
                        onPress={() => navigation.navigate('Dashboard')}
                    >
                        <Ionicons name="stats-chart" size={20} color="#fff" />
                        <Text style={styles.dashboardButtonText}>View Dashboard</Text>
                    </TouchableOpacity>

                    <View style={styles.legendContainer}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.legendDotBlocked]} />
                            <Text style={styles.legendText}>Blocked / Booked</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.legendDotAvailable]} />
                            <Text style={styles.legendText}>Available</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.legendDotPast]} />
                            <Text style={styles.legendText}>Past Date</Text>
                        </View>
                    </View>
                </ScrollView>
            ) : (
                <>
                    <View style={styles.tabs}>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
                            onPress={() => handleTabChange('upcoming')}
                            activeOpacity={0.7}
                        >
                            <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
                                Upcoming
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'completed' && styles.activeTab]}
                            onPress={() => handleTabChange('completed')}
                            activeOpacity={0.7}
                        >
                            <Text style={[styles.tabText, activeTab === 'completed' && styles.activeTabText]}>
                                Completed
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        data={currentBookings}
                        renderItem={renderBookingItem}
                        keyExtractor={keyExtractor}
                        contentContainerStyle={styles.listContent}
                        ListEmptyComponent={ListEmptyComponent}
                        showsVerticalScrollIndicator={false}
                        removeClippedSubviews={true}
                    />
                </>
            )}

            {/* Reuse BookingModal for Blocking logic */}
            {isHostMode && (
                <BookingModal
                    visible={isBlockModalVisible}
                    onClose={() => setIsBlockModalVisible(false)}
                    farmhouse={FARMHOUSES[0]}
                    initialDuration={24}
                    mode="host"
                    onBlockDate={handleBlockConfirm}
                    initialDate={blockInitialDate}
                />
            )}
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    backButton: {
        marginRight: 12,
    },
    headerTitle: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
    modeSwitch: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    modeLabel: {
        marginRight: 8,
        ...Typography.get(14, '500'),
        color: '#666',
    },
    tabs: {
        flexDirection: 'row',
        padding: 4,
        margin: 20,
        backgroundColor: '#eee',
        borderRadius: 12,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    activeTab: {
        backgroundColor: '#fff',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    tabText: {
        ...Typography.get(14, '600'),
        color: '#666',
    },
    activeTabText: {
        color: '#333',
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    bookingCard: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    statusBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
        marginBottom: 12,
    },
    statusConfirmed: {
        backgroundColor: '#E6F4EA',
    },
    statusPending: {
        backgroundColor: '#FFF0E6',
    },
    statusCompleted: {
        backgroundColor: '#E8F4FD',
    },
    statusText: {
        ...Typography.get(12, '600'),
    },
    textConfirmed: {
        color: '#1E8E3E',
    },
    textPending: {
        color: '#F57C00',
    },
    textCompleted: {
        color: '#1976D2',
    },
    bookingTitle: {
        ...Typography.get(16, 'bold'),
        color: '#333',
        marginBottom: 8,
    },
    bookingDetailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    bookingDetailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 16,
    },
    bookingDate: {
        ...Typography.get(14),
        color: '#666',
    },
    bookingCheckIn: {
        ...Typography.get(14, '600'),
        color: '#FF385C',
    },
    bookingLocationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    bookingLocation: {
        ...Typography.get(12),
        color: '#999',
    },
    emptyContainer: {
        padding: 60,
        alignItems: 'center',
    },
    emptyText: {
        ...Typography.get(14),
        color: '#666',
        marginTop: 16,
    },
    // Calendar Styles
    content: {
        padding: 20,
    },
    calendarContainer: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    monthTitle: {
        ...Typography.get(16, 'bold'),
        color: '#333',
    },
    weekRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 8,
    },
    weekDayText: {
        width: '14.28%',
        textAlign: 'center',
        ...Typography.get(12, 'bold'),
        color: '#999',
    },
    daysGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    calendarDay: {
        width: '14.28%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        marginBottom: 8,
    },
    calendarDayBlocked: {
        backgroundColor: '#FF385C',
    },
    calendarDayPast: {
        backgroundColor: '#f5f5f5',
    },
    dayText: {
        ...Typography.get(14),
        color: '#333',
    },
    dayTextBlocked: {
        color: '#fff',
        fontWeight: 'bold',
    },
    dayTextPast: {
        color: '#ccc',
    },
    blockedDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#fff',
        marginTop: 2,
    },
    calendarHint: {
        marginTop: 16,
        ...Typography.get(12),
        color: '#666',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    legendContainer: {
        marginTop: 20,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    legendDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 8,
    },
    legendDotBlocked: {
        backgroundColor: '#FF385C',
    },
    legendDotAvailable: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    legendDotPast: {
        backgroundColor: '#f5f5f5',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    legendText: {
        ...Typography.get(14),
        color: '#666',
    },
    propertyHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingBottom: 16,
        marginBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    propertyLabel: {
        ...Typography.get(14),
        color: '#666',
        marginRight: 8,
    },
    propertyName: {
        ...Typography.get(14, 'bold'),
        color: '#333',
        flex: 1,
    },
    changeLink: {
        ...Typography.get(14, '600'),
        color: '#FF385C',
    },
    dashboardButton: {
        flexDirection: 'row',
        backgroundColor: '#333',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        marginHorizontal: 4, // Align with calendar
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    dashboardButtonText: {
        ...Typography.get(14, 'bold'),
        color: '#fff',
        marginLeft: 10,
    },
});
