import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { BookingDurationSelector } from '../components/BookingDurationSelector';
import { Typography } from '../constants/typography';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;

export const DetailsScreen = () => {
    const route = useRoute<DetailsScreenRouteProp>();
    const { farmhouse } = route.params;
    const [duration, setDuration] = useState<12 | 24 | 36 | 48>(12);

    const calculatePrice = (selectedDuration: number) => {
        // Simple logic: price scales linearly with 12h blocks
        // In a real app, you might have discounts for longer stays
        const blocks = selectedDuration / 12;
        return farmhouse.basePrice * blocks;
    };

    const totalPrice = calculatePrice(duration);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Image source={{ uri: farmhouse.image }} style={styles.image} />
                <View style={styles.content}>
                    <Text style={styles.name}>{farmhouse.name}</Text>
                    <Text style={styles.location}>{farmhouse.location}</Text>

                    <View style={styles.ratingContainer}>
                        <Text style={styles.rating}>★ {farmhouse.rating}</Text>
                        <Text style={styles.reviews}>(120 reviews)</Text>
                    </View>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{farmhouse.description}</Text>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>Amenities</Text>
                    <View style={styles.amenitiesContainer}>
                        {farmhouse.amenities.map((amenity, index) => (
                            <View key={index} style={styles.amenityBadge}>
                                <Text style={styles.amenityText}>{amenity}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.divider} />

                    <BookingDurationSelector
                        selectedDuration={duration}
                        onSelectDuration={setDuration}
                    />
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <View>
                    <Text style={styles.totalPrice}>₹{totalPrice}</Text>
                    <Text style={styles.durationText}>Total for {duration}h</Text>
                </View>
                <TouchableOpacity style={styles.bookButton}>
                    <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        paddingBottom: 100,
    },
    image: {
        width: '100%',
        height: 300,
    },
    content: {
        padding: 20,
    },
    name: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginBottom: 4,
    },
    location: {
        ...Typography.get(16),
        color: '#666',
        marginBottom: 12,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    rating: {
        ...Typography.get(16, 'bold'),
        color: '#333',
        marginRight: 8,
    },
    reviews: {
        ...Typography.get(14),
        color: '#666',
        textDecorationLine: 'underline',
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 20,
    },
    sectionTitle: {
        ...Typography.get(18, 'bold'),
        color: '#333',
        marginBottom: 12,
    },
    description: {
        ...Typography.get(16),
        color: '#444',
        lineHeight: 24,
    },
    amenitiesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    amenityBadge: {
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        marginRight: 8,
        marginBottom: 8,
    },
    amenityText: {
        ...Typography.get(14),
        color: '#555',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalPrice: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
    durationText: {
        ...Typography.get(14),
        color: '#666',
    },
    bookButton: {
        backgroundColor: '#FF5A5F',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    bookButtonText: {
        color: '#fff',
        ...Typography.get(16, 'bold'),
    },
});
