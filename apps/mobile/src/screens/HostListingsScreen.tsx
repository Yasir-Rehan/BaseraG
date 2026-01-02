import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';

// Mock host listings data
const HOST_LISTINGS = [
    {
        id: '1',
        name: 'Sunset Farmhouse',
        location: 'Shamirpet, Hyderabad',
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
        baseraScore: 9.2,
        price: 5500,
        status: 'active',
        bookingsThisMonth: 8,
        earnings: 44000,
    },
    {
        id: '2',
        name: 'Mountain View Villa',
        location: 'Vikarabad, Telangana',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
        baseraScore: 8.8,
        price: 8500,
        status: 'active',
        bookingsThisMonth: 5,
        earnings: 42500,
    },
    {
        id: '3',
        name: 'Lakeside Retreat',
        location: 'Chevella, Hyderabad',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
        baseraScore: 7.5,
        price: 4000,
        status: 'pending_verification',
        bookingsThisMonth: 0,
        earnings: 0,
    },
];

interface Listing {
    id: string;
    name: string;
    location: string;
    image: string;
    baseraScore: number;
    price: number;
    status: string;
    bookingsThisMonth: number;
    earnings: number;
}

const ListingCard = ({ listing }: { listing: Listing }) => {
    const navigation = useNavigation<any>();

    return (
        <TouchableOpacity
            style={styles.listingCard}
            activeOpacity={0.9}
        >
            {/* Image */}
            <Image source={{ uri: listing.image }} style={styles.listingImage} />

            {/* Status Badge */}
            <View style={[
                styles.statusBadge,
                listing.status === 'active' ? styles.statusActive : styles.statusPending
            ]}>
                <Text style={styles.statusText}>
                    {listing.status === 'active' ? 'Active' : 'Pending Verification'}
                </Text>
            </View>

            {/* Content */}
            <View style={styles.listingContent}>
                <View style={styles.listingHeader}>
                    <View style={styles.listingInfo}>
                        <Text style={styles.listingName}>{listing.name}</Text>
                        <View style={styles.locationRow}>
                            <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
                            <Text style={styles.listingLocation}>{listing.location}</Text>
                        </View>
                    </View>
                    <View style={styles.scoreContainer}>
                        <Ionicons name="star" size={12} color="#FFD700" />
                        <Text style={styles.scoreText}>{listing.baseraScore}</Text>
                    </View>
                </View>

                {/* Stats Row */}
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{listing.bookingsThisMonth}</Text>
                        <Text style={styles.statLabel}>Bookings</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>₹{(listing.earnings / 1000).toFixed(0)}k</Text>
                        <Text style={styles.statLabel}>Earned</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>₹{listing.price}</Text>
                        <Text style={styles.statLabel}>Per Night</Text>
                    </View>
                </View>

                {/* Actions */}
                <View style={styles.actionsRow}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="create-outline" size={18} color={Colors.primary} />
                        <Text style={styles.actionText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="calendar-outline" size={18} color={Colors.primary} />
                        <Text style={styles.actionText}>Availability</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="stats-chart-outline" size={18} color={Colors.primary} />
                        <Text style={styles.actionText}>Analytics</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export const HostListingsScreen = () => {
    const navigation = useNavigation<any>();

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Listings</Text>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate('BecomeHost')}
                >
                    <Ionicons name="add" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            {/* Summary Card */}
            <View style={styles.summaryCard}>
                <View style={styles.summaryItem}>
                    <Text style={styles.summaryValue}>{HOST_LISTINGS.length}</Text>
                    <Text style={styles.summaryLabel}>Properties</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryItem}>
                    <Text style={styles.summaryValue}>
                        {HOST_LISTINGS.filter(l => l.status === 'active').length}
                    </Text>
                    <Text style={styles.summaryLabel}>Active</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryItem}>
                    <Text style={styles.summaryValue}>
                        ₹{(HOST_LISTINGS.reduce((sum, l) => sum + l.earnings, 0) / 1000).toFixed(0)}k
                    </Text>
                    <Text style={styles.summaryLabel}>This Month</Text>
                </View>
            </View>

            {/* Listings */}
            <FlatList
                data={HOST_LISTINGS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <ListingCard listing={item} />}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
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
        alignItems: 'center',
        justifyContent: 'space-between',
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
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    summaryCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginTop: 20,
        padding: 20,
        borderRadius: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    summaryItem: {
        flex: 1,
        alignItems: 'center',
    },
    summaryValue: {
        ...Typography.get(22, '700'),
        color: '#333',
        marginBottom: 4,
    },
    summaryLabel: {
        ...Typography.get(12, '400'),
        color: '#666',
    },
    summaryDivider: {
        width: 1,
        backgroundColor: '#eee',
    },
    listContent: {
        padding: 20,
        paddingTop: 16,
    },
    listingCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    listingImage: {
        width: '100%',
        height: 160,
    },
    statusBadge: {
        position: 'absolute',
        top: 12,
        left: 12,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    statusActive: {
        backgroundColor: '#16A34A',
    },
    statusPending: {
        backgroundColor: '#F59E0B',
    },
    statusText: {
        ...Typography.get(11, '600'),
        color: '#fff',
    },
    listingContent: {
        padding: 16,
    },
    listingHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    listingInfo: {
        flex: 1,
    },
    listingName: {
        ...Typography.get(18, '600'),
        color: '#333',
        marginBottom: 4,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    listingLocation: {
        ...Typography.get(13, '400'),
        color: Colors.textSecondary,
    },
    scoreContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        gap: 4,
    },
    scoreText: {
        ...Typography.get(14, '700'),
        color: '#fff',
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        ...Typography.get(16, '700'),
        color: '#333',
        marginBottom: 2,
    },
    statLabel: {
        ...Typography.get(11, '400'),
        color: '#666',
    },
    statDivider: {
        width: 1,
        backgroundColor: '#ddd',
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        backgroundColor: '#FFF0F3',
        borderRadius: 10,
        gap: 6,
    },
    actionText: {
        ...Typography.get(12, '600'),
        color: Colors.primary,
    },
});

export default HostListingsScreen;
