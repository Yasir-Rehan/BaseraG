import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Typography } from '../constants/typography';
import { FARMHOUSES } from '../types/farmhouse';

// Mock Bookings Data with new status types
type BookingStatus = 'waiting_for_host' | 'approved' | 'rejected' | 'completed' | 'requoted';

interface Booking {
    id: string;
    propertyId: string;
    date: string;
    checkIn: string;
    guests: number;
    duration: string;
    status: BookingStatus;
    amount: number;
    alternativeDate?: string; // If host suggests alternative
    hostMessage?: string; // Optional message from host
}

const UPCOMING_BOOKINGS: Booking[] = [
    {
        id: '1',
        propertyId: '1',
        date: '12 Dec - 14 Dec',
        checkIn: '10:00 AM',
        guests: 4,
        duration: '24 Hours',
        status: 'waiting_for_host',
        amount: 15000
    },
    {
        id: '2',
        propertyId: '3',
        date: '25 Dec - 26 Dec',
        checkIn: '02:00 PM',
        guests: 6,
        duration: '12 Hours',
        status: 'approved',
        amount: 25000
    },
    {
        id: '5',
        propertyId: '2',
        date: '28 Dec - 29 Dec',
        checkIn: '11:00 AM',
        guests: 3,
        duration: '24 Hours',
        status: 'requoted',
        amount: 18000,
        alternativeDate: '30 Dec - 31 Dec',
        hostMessage: 'The requested date is booked. Available on 30th!'
    },
];

const COMPLETED_BOOKINGS: Booking[] = [
    {
        id: '3',
        propertyId: '2',
        date: '10 Nov - 12 Nov',
        checkIn: '11:00 AM',
        guests: 3,
        duration: '36 Hours',
        status: 'completed',
        amount: 12000
    },
    {
        id: '4',
        propertyId: '4',
        date: '01 Oct - 03 Oct',
        checkIn: '09:00 AM',
        guests: 5,
        duration: '48 Hours',
        status: 'completed',
        amount: 22000
    },
];

const getStatusInfo = (status: BookingStatus) => {
    switch (status) {
        case 'waiting_for_host':
            return { label: 'Waiting for Host', bgColor: '#FFF7ED', textColor: '#EA580C' };
        case 'approved':
            return { label: 'Approved', bgColor: '#DCFCE7', textColor: '#16A34A' };
        case 'rejected':
            return { label: 'Rejected', bgColor: '#FEE2E2', textColor: '#DC2626' };
        case 'requoted':
            return { label: 'New Date Suggested', bgColor: '#FEF3C7', textColor: '#D97706' };
        case 'completed':
            return { label: 'Completed', bgColor: '#E8F4FD', textColor: '#1976D2' };
        default:
            return { label: status, bgColor: '#F0F0F0', textColor: '#666' };
    }
};

export const MyBookingsScreen = () => {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');

    const currentBookings = useMemo(() =>
        activeTab === 'upcoming' ? UPCOMING_BOOKINGS : COMPLETED_BOOKINGS,
        [activeTab]
    );

    const handlePayNow = useCallback((booking: Booking) => {
        Alert.alert(
            "Proceed to Payment",
            `Pay ₹${(booking.amount * 0.5).toLocaleString()} now (50% advance) for ${booking.date}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Pay Now",
                    onPress: () => Alert.alert("Demo", "Payment gateway would open here.")
                }
            ]
        );
    }, []);

    const handleAcceptNewDate = useCallback((booking: Booking) => {
        Alert.alert(
            "Accept New Date?",
            `Accept the host's suggested date: ${booking.alternativeDate}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Accept",
                    onPress: () => Alert.alert("Accepted!", "Your booking has been updated with the new date.")
                }
            ]
        );
    }, []);

    const renderBookingItem = useCallback(({ item }: { item: Booking }) => {
        const property = FARMHOUSES.find(p => p.id === item.propertyId);
        if (!property) return null;

        const statusInfo = getStatusInfo(item.status);

        return (
            <View style={styles.bookingCard}>
                <View style={[styles.statusBadge, { backgroundColor: statusInfo.bgColor }]}>
                    <Text style={[styles.statusText, { color: statusInfo.textColor }]}>
                        {statusInfo.label}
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

                <View style={styles.bookingDetailsRow}>
                    <View style={styles.bookingDetailItem}>
                        <Ionicons name="people-outline" size={16} color="#666" />
                        <Text style={styles.bookingDate}> {item.guests} Guest{item.guests > 1 ? 's' : ''}</Text>
                    </View>
                    <View style={styles.bookingDetailItem}>
                        <Ionicons name="hourglass-outline" size={16} color="#666" />
                        <Text style={styles.bookingDate}> {item.duration}</Text>
                    </View>
                </View>

                <View style={styles.bookingLocationRow}>
                    <Ionicons name="location-outline" size={16} color="#999" />
                    <Text style={styles.bookingLocation}> {property.location}</Text>
                </View>

                {/* Show alternative date message if requoted */}
                {item.status === 'requoted' && item.alternativeDate && (
                    <View style={styles.alternativeDateBox}>
                        <Ionicons name="swap-horizontal" size={16} color="#D97706" />
                        <View style={styles.alternativeDateContent}>
                            <Text style={styles.alternativeDateLabel}>Host suggests:</Text>
                            <Text style={styles.alternativeDateValue}>{item.alternativeDate}</Text>
                            {item.hostMessage && (
                                <Text style={styles.hostMessage}>"{item.hostMessage}"</Text>
                            )}
                        </View>
                    </View>
                )}

                {/* Amount and Action Button */}
                <View style={styles.bookingFooter}>
                    <View>
                        <Text style={styles.amountLabel}>Estimated Total</Text>
                        <Text style={styles.amountValue}>₹{item.amount.toLocaleString()}</Text>
                    </View>

                    {item.status === 'approved' && (
                        <TouchableOpacity
                            style={styles.payButton}
                            onPress={() => handlePayNow(item)}
                        >
                            <Text style={styles.payButtonText}>Pay Now</Text>
                        </TouchableOpacity>
                    )}

                    {item.status === 'requoted' && (
                        <TouchableOpacity
                            style={styles.acceptButton}
                            onPress={() => handleAcceptNewDate(item)}
                        >
                            <Text style={styles.acceptButtonText}>Accept Date</Text>
                        </TouchableOpacity>
                    )}

                    {item.status === 'waiting_for_host' && (
                        <View style={styles.waitingBadge}>
                            <Ionicons name="time" size={16} color="#EA580C" />
                            <Text style={styles.waitingText}>Pending</Text>
                        </View>
                    )}
                </View>
            </View>
        );
    }, [handlePayNow, handleAcceptNewDate]);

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
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity
                        onPress={handleGoBack}
                        style={styles.backButton}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="arrow-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>My Bookings</Text>
                </View>
            </View>

            {/* Tabs */}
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

            {/* Bookings List */}
            <FlatList
                data={currentBookings}
                renderItem={renderBookingItem}
                keyExtractor={keyExtractor}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={ListEmptyComponent}
                showsVerticalScrollIndicator={false}
                removeClippedSubviews={true}
            />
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
    statusText: {
        ...Typography.get(12, '600'),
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
        marginBottom: 12,
    },
    bookingLocation: {
        ...Typography.get(12),
        color: '#999',
    },
    alternativeDateBox: {
        flexDirection: 'row',
        backgroundColor: '#FEF3C7',
        padding: 12,
        borderRadius: 10,
        marginBottom: 12,
        gap: 10,
    },
    alternativeDateContent: {
        flex: 1,
    },
    alternativeDateLabel: {
        ...Typography.get(12),
        color: '#92400E',
    },
    alternativeDateValue: {
        ...Typography.get(14, '600'),
        color: '#D97706',
    },
    hostMessage: {
        ...Typography.get(12),
        color: '#92400E',
        fontStyle: 'italic',
        marginTop: 4,
    },
    bookingFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    amountLabel: {
        ...Typography.get(11),
        color: '#999',
    },
    amountValue: {
        ...Typography.get(18, '700'),
        color: '#333',
    },
    payButton: {
        backgroundColor: '#FF385C',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    payButtonText: {
        ...Typography.get(14, '600'),
        color: '#fff',
    },
    acceptButton: {
        backgroundColor: '#16A34A',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 10,
    },
    acceptButtonText: {
        ...Typography.get(14, '600'),
        color: '#fff',
    },
    waitingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF7ED',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        gap: 6,
    },
    waitingText: {
        ...Typography.get(13, '600'),
        color: '#EA580C',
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
});
