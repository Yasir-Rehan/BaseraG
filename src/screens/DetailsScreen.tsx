import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions, StatusBar, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Typography } from '../constants/typography';
import { useFavorites } from '../context/FavoritesContext';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;
type DetailsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');

export const DetailsScreen = () => {
    const route = useRoute<DetailsScreenRouteProp>();
    const navigation = useNavigation<DetailsScreenNavigationProp>();
    const { farmhouse } = route.params;
    const [activeSlide, setActiveSlide] = useState(0);
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const favorite = isFavorite(farmhouse.id);
    const [duration, setDuration] = useState<12 | 24 | 36 | 48>(12);

    // Calculate total price based on duration (basePrice is for 12h)
    const totalPrice = (farmhouse.basePrice / 12) * duration;

    const toggleFavorite = () => {
        if (favorite) {
            removeFavorite(farmhouse.id);
        } else {
            addFavorite(farmhouse.id);
        }
    };

    const onScroll = (event: any) => {
        const slide = Math.ceil(event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width);
        if (slide !== activeSlide) {
            setActiveSlide(slide);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Image Carousel */}
                <View style={styles.carouselContainer}>
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onScroll={onScroll}
                        scrollEventThrottle={16}
                    >
                        {farmhouse.images.map((image, index) => (
                            <Image key={index} source={{ uri: image }} style={styles.carouselImage} />
                        ))}
                    </ScrollView>

                    {/* Header Buttons Overlay */}
                    <View style={styles.headerOverlay}>
                        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
                            <Ionicons name="arrow-back" size={24} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton} onPress={toggleFavorite}>
                            <Ionicons name={favorite ? "heart" : "heart-outline"} size={24} color={favorite ? "#FF385C" : "#fff"} />
                        </TouchableOpacity>
                    </View>

                    {/* Pagination Dots */}
                    <View style={styles.pagination}>
                        {farmhouse.images.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.paginationDot,
                                    index === activeSlide ? styles.paginationDotActive : null
                                ]}
                            />
                        ))}
                    </View>
                </View>

                <View style={styles.content}>
                    {/* Title & Location */}
                    <Text style={styles.name}>{farmhouse.name}</Text>
                    <View style={styles.locationRow}>
                        <Ionicons name="location-outline" size={16} color="#666" />
                        <Text style={styles.location}>{farmhouse.location}</Text>
                    </View>

                    {/* Stats Row */}
                    <View style={styles.statsContainer}>
                        <View style={styles.statItem}>
                            <View style={styles.statIconContainer}>
                                <Ionicons name="bed-outline" size={24} color="#FF385C" />
                            </View>
                            <Text style={styles.statLabel}>Bedrooms</Text>
                            <Text style={styles.statValue}>{farmhouse.bedrooms} Bed</Text>
                        </View>
                        <View style={styles.statItem}>
                            <View style={styles.statIconContainer}>
                                <Ionicons name="water-outline" size={24} color="#FF385C" />
                            </View>
                            <Text style={styles.statLabel}>Bathroom</Text>
                            <Text style={styles.statValue}>{farmhouse.bathrooms} Bath</Text>
                        </View>
                        <View style={styles.statItem}>
                            <View style={styles.statIconContainer}>
                                <Ionicons name="scan-outline" size={24} color="#FF385C" />
                            </View>
                            <Text style={styles.statLabel}>Area</Text>
                            <Text style={styles.statValue}>{farmhouse.area} ft²</Text>
                        </View>
                    </View>

                    {/* Owner Info */}
                    <View style={styles.ownerContainer}>
                        <Image source={{ uri: farmhouse.owner.image }} style={styles.ownerImage} />
                        <View style={styles.ownerInfo}>
                            <Text style={styles.ownerName}>{farmhouse.owner.name}</Text>
                            <Text style={styles.ownerRole}>{farmhouse.owner.role}</Text>
                        </View>
                        <View style={styles.ownerActions}>
                            <TouchableOpacity style={styles.ownerActionButton}>
                                <Ionicons name="chatbubble-ellipses-outline" size={20} color="#FF385C" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.ownerActionButton}>
                                <Ionicons name="call-outline" size={20} color="#FF385C" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Duration Selector */}
                    <Text style={styles.sectionTitle}>Select Duration</Text>
                    <View style={styles.durationContainer}>
                        {[12, 24, 36, 48].map((hours) => (
                            <TouchableOpacity
                                key={hours}
                                style={[
                                    styles.durationOption,
                                    duration === hours && styles.durationOptionSelected
                                ]}
                                onPress={() => setDuration(hours as any)}
                            >
                                <Text style={[
                                    styles.durationText,
                                    duration === hours && styles.durationTextSelected
                                ]}>{hours}h</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Description */}
                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{farmhouse.description}</Text>

                    {/* Home Facilities */}
                    <Text style={styles.sectionTitle}>Home Facilities</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.amenitiesScroll}>
                        {farmhouse.amenities.map((amenity, index) => (
                            <View key={index} style={styles.amenityChip}>
                                <Ionicons name="checkmark-circle-outline" size={20} color="#FF385C" style={styles.amenityIcon} />
                                <Text style={styles.amenityText}>{amenity}</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <View>
                    <Text style={styles.price}>₹{totalPrice.toLocaleString()}</Text>
                    <Text style={styles.priceUnit}>for {duration} hours</Text>
                </View>
                <TouchableOpacity
                    style={styles.bookButton}
                    onPress={() => {
                        Alert.alert(
                            'Booking Options',
                            'Would you like to schedule a visit or rent this property?',
                            [
                                { text: 'Cancel', style: 'cancel' },
                                { text: 'Schedule Visit', onPress: () => navigation.navigate('BookVisit', { farmhouse }) },
                                { text: 'Rent Now', onPress: () => navigation.navigate('PaymentBreakdown', { farmhouse: { ...farmhouse, basePrice: totalPrice } }) },
                            ]
                        );
                    }}
                >
                    <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </View>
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
    carouselContainer: {
        height: 300,
        width: '100%',
        position: 'relative',
    },
    carouselImage: {
        width: width,
        height: 300,
        resizeMode: 'cover',
    },
    headerOverlay: {
        position: 'absolute',
        top: 40,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pagination: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.5)',
        marginHorizontal: 4,
    },
    paginationDotActive: {
        backgroundColor: '#fff',
        width: 20,
    },
    content: {
        padding: 20,
    },
    name: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginBottom: 8,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    location: {
        ...Typography.get(14),
        color: '#666',
        marginLeft: 4,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
        backgroundColor: '#F8F9FA',
        padding: 16,
        borderRadius: 16,
    },
    statItem: {
        alignItems: 'center',
    },
    statIconContainer: {
        marginBottom: 8,
    },
    statLabel: {
        ...Typography.get(12),
        color: '#999',
        marginBottom: 4,
    },
    statValue: {
        ...Typography.get(14, 'bold'),
        color: '#333',
    },
    ownerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        padding: 16,
        backgroundColor: '#fff',
        borderRadius: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    ownerImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
    },
    ownerInfo: {
        flex: 1,
    },
    ownerName: {
        ...Typography.get(16, 'bold'),
        color: '#333',
        marginBottom: 4,
    },
    ownerRole: {
        ...Typography.get(12),
        color: '#666',
    },
    ownerActions: {
        flexDirection: 'row',
    },
    ownerActionButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#FFF0F3',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
    sectionTitle: {
        ...Typography.get(18, 'bold'),
        color: '#333',
        marginBottom: 12,
    },
    description: {
        ...Typography.get(14),
        color: '#666',
        lineHeight: 24,
        marginBottom: 24,
    },
    amenitiesScroll: {
        marginBottom: 20,
    },
    amenityChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        marginRight: 12,
    },
    amenityIcon: {
        marginRight: 8,
    },
    amenityText: {
        ...Typography.get(14, '600'),
        color: '#333',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    price: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
    priceUnit: {
        ...Typography.get(14),
        color: '#666',
    },
    bookButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 16,
    },
    bookButtonText: {
        color: '#fff',
        ...Typography.get(16, 'bold'),
    },
    durationContainer: {
        flexDirection: 'row',
        marginBottom: 24,
    },
    durationOption: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#eee',
        marginRight: 12,
        backgroundColor: '#fff',
    },
    durationOptionSelected: {
        backgroundColor: '#FF385C',
        borderColor: '#FF385C',
    },
    durationText: {
        ...Typography.get(14),
        color: '#333',
    },
    durationTextSelected: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
