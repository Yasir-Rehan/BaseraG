import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';

// Mock booking/enquiry data
type EnquiryStatus = 'pending' | 'approved' | 'rejected';

interface Enquiry {
    id: string;
    guestName: string;
    propertyName: string;
    checkIn: string;
    checkInTime: string;
    duration: string;
    guests: number;
    estimatedAmount: number;
    status: EnquiryStatus;
    submittedAt: string;
}

interface Booking {
    id: string;
    guestName: string;
    propertyName: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    amount: number;
    status: 'today' | 'upcoming';
}

const MOCK_ENQUIRIES: Enquiry[] = [
    {
        id: 'e1',
        guestName: 'Ananya Gupta',
        propertyName: 'Sunset Farmhouse',
        checkIn: '2026-01-10',
        checkInTime: '14:00',
        duration: '24 Hours',
        guests: 5,
        estimatedAmount: 18000,
        status: 'pending',
        submittedAt: '2 hours ago'
    },
    {
        id: 'e2',
        guestName: 'Vikram Reddy',
        propertyName: 'Mountain View Villa',
        checkIn: '2026-01-15',
        checkInTime: '10:00',
        duration: '36 Hours',
        guests: 8,
        estimatedAmount: 32000,
        status: 'pending',
        submittedAt: '5 hours ago'
    },
];

const MOCK_BOOKINGS: Booking[] = [
    {
        id: '1',
        guestName: 'Rahul Sharma',
        propertyName: 'Sunset Farmhouse',
        checkIn: '2026-01-01',
        checkOut: '2026-01-03',
        guests: 4,
        amount: 15000,
        status: 'today',
    },
    {
        id: '2',
        guestName: 'Priya Patel',
        propertyName: 'Mountain View Villa',
        checkIn: '2026-01-05',
        checkOut: '2026-01-07',
        guests: 6,
        amount: 25000,
        status: 'upcoming',
    },
];

const EnquiryCard = ({
    enquiry,
    onApprove,
    onReject,
    onRequote
}: {
    enquiry: Enquiry;
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
    onRequote: (id: string) => void;
}) => (
    <View style={styles.enquiryCard}>
        <View style={styles.enquiryHeader}>
            <View style={styles.guestAvatar}>
                <Text style={styles.avatarText}>{enquiry.guestName.charAt(0)}</Text>
            </View>
            <View style={styles.enquiryInfo}>
                <Text style={styles.guestName}>{enquiry.guestName}</Text>
                <Text style={styles.propertyName}>{enquiry.propertyName}</Text>
            </View>
            <View style={styles.pendingBadge}>
                <Text style={styles.pendingText}>Pending</Text>
            </View>
        </View>

        <View style={styles.enquiryDetails}>
            <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                    <Ionicons name="calendar-outline" size={16} color={Colors.textSecondary} />
                    <Text style={styles.detailText}>{enquiry.checkIn}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
                    <Text style={styles.detailText}>{enquiry.checkInTime}</Text>
                </View>
            </View>
            <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                    <Ionicons name="hourglass-outline" size={16} color={Colors.textSecondary} />
                    <Text style={styles.detailText}>{enquiry.duration}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Ionicons name="people-outline" size={16} color={Colors.textSecondary} />
                    <Text style={styles.detailText}>{enquiry.guests} Guests</Text>
                </View>
            </View>
        </View>

        <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Estimated Amount</Text>
            <Text style={styles.amountValue}>₹{enquiry.estimatedAmount.toLocaleString()}</Text>
        </View>

        <View style={styles.actionButtons}>
            <TouchableOpacity
                style={styles.approveButton}
                onPress={() => onApprove(enquiry.id)}
            >
                <Ionicons name="checkmark" size={18} color="#fff" />
                <Text style={styles.approveButtonText}>Approve</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.requoteButton}
                onPress={() => onRequote(enquiry.id)}
            >
                <Ionicons name="swap-horizontal" size={18} color="#D97706" />
                <Text style={styles.requoteButtonText}>Suggest Date</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.rejectButton}
                onPress={() => onReject(enquiry.id)}
            >
                <Ionicons name="close" size={18} color="#DC2626" />
            </TouchableOpacity>
        </View>

        <Text style={styles.submittedAt}>Submitted {enquiry.submittedAt}</Text>
    </View>
);

const BookingCard = ({ booking }: { booking: Booking }) => (
    <View style={styles.bookingCard}>
        <View style={styles.bookingHeader}>
            <View style={styles.guestAvatar}>
                <Text style={styles.avatarText}>{booking.guestName.charAt(0)}</Text>
            </View>
            <View style={styles.bookingInfo}>
                <Text style={styles.guestName}>{booking.guestName}</Text>
                <Text style={styles.propertyName}>{booking.propertyName}</Text>
            </View>
            <View style={[styles.statusBadge, booking.status === 'today' && styles.statusToday]}>
                <Text style={[styles.statusText, booking.status === 'today' && styles.statusTextToday]}>
                    {booking.status === 'today' ? 'Today' : 'Upcoming'}
                </Text>
            </View>
        </View>

        <View style={styles.bookingDetails}>
            <View style={styles.detailItem}>
                <Ionicons name="calendar-outline" size={16} color={Colors.textSecondary} />
                <Text style={styles.detailText}>{booking.checkIn} - {booking.checkOut}</Text>
            </View>
            <View style={styles.detailItem}>
                <Ionicons name="people-outline" size={16} color={Colors.textSecondary} />
                <Text style={styles.detailText}>{booking.guests} guests</Text>
            </View>
        </View>

        <View style={styles.bookingFooter}>
            <Text style={styles.amountValue}>₹{booking.amount.toLocaleString()}</Text>
            <TouchableOpacity style={styles.viewButton}>
                <Text style={styles.viewButtonText}>View Details</Text>
            </TouchableOpacity>
        </View>
    </View>
);

export const HostBookingsScreen = () => {
    const [activeTab, setActiveTab] = useState<'enquiries' | 'today' | 'upcoming'>('enquiries');
    const [enquiries, setEnquiries] = useState(MOCK_ENQUIRIES);
    const [showRequoteModal, setShowRequoteModal] = useState(false);
    const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
    const [alternativeDate, setAlternativeDate] = useState('');
    const [hostMessage, setHostMessage] = useState('');

    const todayBookings = MOCK_BOOKINGS.filter(b => b.status === 'today');
    const upcomingBookings = MOCK_BOOKINGS.filter(b => b.status === 'upcoming');
    const pendingEnquiries = enquiries.filter(e => e.status === 'pending');

    const handleApprove = (id: string) => {
        Alert.alert(
            "Approve Enquiry",
            "Confirm this booking? The guest will be notified to proceed with payment.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Approve",
                    onPress: () => {
                        setEnquiries(prev => prev.filter(e => e.id !== id));
                        Alert.alert("Approved!", "The guest has been notified to proceed with payment.");
                    }
                }
            ]
        );
    };

    const handleReject = (id: string) => {
        Alert.alert(
            "Reject Enquiry",
            "Are you sure you want to reject this enquiry?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Reject",
                    style: "destructive",
                    onPress: () => {
                        setEnquiries(prev => prev.filter(e => e.id !== id));
                        Alert.alert("Rejected", "The guest has been notified.");
                    }
                }
            ]
        );
    };

    const handleRequote = (id: string) => {
        setSelectedEnquiryId(id);
        setAlternativeDate('');
        setHostMessage('');
        setShowRequoteModal(true);
    };

    const submitRequote = () => {
        if (!alternativeDate.trim()) {
            Alert.alert("Error", "Please enter an alternative date");
            return;
        }

        setEnquiries(prev => prev.filter(e => e.id !== selectedEnquiryId));
        setShowRequoteModal(false);
        Alert.alert("Sent!", "Your alternative date has been sent to the guest.");
    };

    const renderContent = () => {
        if (activeTab === 'enquiries') {
            return pendingEnquiries.length > 0 ? (
                pendingEnquiries.map(enquiry => (
                    <EnquiryCard
                        key={enquiry.id}
                        enquiry={enquiry}
                        onApprove={handleApprove}
                        onReject={handleReject}
                        onRequote={handleRequote}
                    />
                ))
            ) : (
                <View style={styles.emptyState}>
                    <Ionicons name="mail-open-outline" size={64} color={Colors.border} />
                    <Text style={styles.emptyTitle}>No pending enquiries</Text>
                    <Text style={styles.emptySubtitle}>New guest enquiries will appear here</Text>
                </View>
            );
        }

        const bookings = activeTab === 'today' ? todayBookings : upcomingBookings;

        return bookings.length > 0 ? (
            bookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} />
            ))
        ) : (
            <View style={styles.emptyState}>
                <Ionicons name="calendar-outline" size={64} color={Colors.border} />
                <Text style={styles.emptyTitle}>No {activeTab} bookings</Text>
                <Text style={styles.emptySubtitle}>
                    {activeTab === 'today'
                        ? "You don't have any reservations for today"
                        : "You don't have any future reservations"
                    }
                </Text>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Bookings</Text>
            </View>

            {/* Tab Pills */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tabPill, activeTab === 'enquiries' && styles.tabPillActive]}
                    onPress={() => setActiveTab('enquiries')}
                >
                    <Text style={[styles.tabText, activeTab === 'enquiries' && styles.tabTextActive]}>
                        Enquiries
                    </Text>
                    {pendingEnquiries.length > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{pendingEnquiries.length}</Text>
                        </View>
                    )}
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tabPill, activeTab === 'today' && styles.tabPillActive]}
                    onPress={() => setActiveTab('today')}
                >
                    <Text style={[styles.tabText, activeTab === 'today' && styles.tabTextActive]}>
                        Today
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tabPill, activeTab === 'upcoming' && styles.tabPillActive]}
                    onPress={() => setActiveTab('upcoming')}
                >
                    <Text style={[styles.tabText, activeTab === 'upcoming' && styles.tabTextActive]}>
                        Upcoming
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {renderContent()}
            </ScrollView>

            {/* Requote Modal */}
            <Modal
                visible={showRequoteModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowRequoteModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Suggest Alternative Date</Text>
                            <TouchableOpacity onPress={() => setShowRequoteModal(false)}>
                                <Ionicons name="close" size={24} color="#666" />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.inputLabel}>Alternative Date</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="e.g., 15 Jan - 16 Jan"
                            value={alternativeDate}
                            onChangeText={setAlternativeDate}
                        />

                        <Text style={styles.inputLabel}>Message (Optional)</Text>
                        <TextInput
                            style={[styles.textInput, styles.textArea]}
                            placeholder="Add a message for the guest..."
                            value={hostMessage}
                            onChangeText={setHostMessage}
                            multiline
                            numberOfLines={3}
                        />

                        <TouchableOpacity style={styles.submitButton} onPress={submitRequote}>
                            <Text style={styles.submitButtonText}>Send to Guest</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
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
    tabContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
        gap: 10,
    },
    tabPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 25,
        backgroundColor: '#f0f0f0',
        gap: 6,
    },
    tabPillActive: {
        backgroundColor: '#1a1a1a',
    },
    tabText: {
        ...Typography.get(14, '500'),
        color: '#666',
    },
    tabTextActive: {
        color: '#fff',
    },
    badge: {
        backgroundColor: '#FF385C',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
        minWidth: 20,
        alignItems: 'center',
    },
    badgeText: {
        ...Typography.get(11, '600'),
        color: '#fff',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    // Enquiry Card Styles
    enquiryCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#FF385C',
    },
    enquiryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    enquiryInfo: {
        flex: 1,
    },
    pendingBadge: {
        backgroundColor: '#FFF7ED',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    pendingText: {
        ...Typography.get(11, '600'),
        color: '#EA580C',
    },
    enquiryDetails: {
        marginBottom: 12,
    },
    detailRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    amountRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        paddingBottom: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    amountLabel: {
        ...Typography.get(13),
        color: '#666',
    },
    amountValue: {
        ...Typography.get(18, '700'),
        color: '#333',
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 8,
    },
    approveButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#16A34A',
        paddingVertical: 12,
        borderRadius: 10,
        gap: 6,
    },
    approveButtonText: {
        ...Typography.get(14, '600'),
        color: '#fff',
    },
    requoteButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FEF3C7',
        paddingVertical: 12,
        borderRadius: 10,
        gap: 6,
    },
    requoteButtonText: {
        ...Typography.get(13, '600'),
        color: '#D97706',
    },
    rejectButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FEE2E2',
        borderRadius: 10,
    },
    submittedAt: {
        ...Typography.get(11),
        color: '#999',
        textAlign: 'right',
    },
    // Booking Card Styles
    bookingCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    bookingHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    guestAvatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarText: {
        ...Typography.get(18, '600'),
        color: '#fff',
    },
    bookingInfo: {
        flex: 1,
    },
    guestName: {
        ...Typography.get(16, '600'),
        color: '#333',
        marginBottom: 2,
    },
    propertyName: {
        ...Typography.get(13, '400'),
        color: '#666',
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
    },
    statusToday: {
        backgroundColor: '#E8F5E9',
    },
    statusText: {
        ...Typography.get(12, '600'),
        color: '#666',
    },
    statusTextToday: {
        color: '#16A34A',
    },
    bookingDetails: {
        flexDirection: 'row',
        gap: 20,
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    detailText: {
        ...Typography.get(13, '400'),
        color: Colors.textSecondary,
    },
    bookingFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    viewButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: Colors.primary,
    },
    viewButtonText: {
        ...Typography.get(13, '600'),
        color: '#fff',
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 80,
    },
    emptyTitle: {
        ...Typography.get(18, '600'),
        color: '#333',
        marginTop: 16,
        marginBottom: 8,
    },
    emptySubtitle: {
        ...Typography.get(14, '400'),
        color: '#666',
        textAlign: 'center',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        ...Typography.get(18, '700'),
        color: '#333',
    },
    inputLabel: {
        ...Typography.get(14, '600'),
        color: '#333',
        marginBottom: 8,
    },
    textInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
        ...Typography.get(14),
        color: '#333',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    submitButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    submitButtonText: {
        ...Typography.get(16, '600'),
        color: '#fff',
    },
});

export default HostBookingsScreen;
