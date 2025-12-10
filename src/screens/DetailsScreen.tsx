import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Typography } from '../constants/typography';
import { useFavorites } from '../context/FavoritesContext';
import { BookingModal } from '../components/BookingModal';
import { CustomDropdown } from '../components/CustomDropdown';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;
type DetailsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');

const DURATION_OPTIONS = ["12 Hours", "24 Hours", "36 Hours", "48 Hours"];

export const DetailsScreen = () => {
    const route = useRoute<DetailsScreenRouteProp>();
    const navigation = useNavigation<DetailsScreenNavigationProp>();
    const { farmhouse } = route.params;
    const insets = useSafeAreaInsets();

    const [activeSlide, setActiveSlide] = useState(0);
    const [durationString, setDurationString] = useState("12 Hours");
    const [isBookingModalVisible, setIsBookingModalVisible] = useState(false);

    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const favorite = isFavorite(farmhouse.id);

    // Memoize calculated values
    const duration = useMemo(() => parseInt(durationString.split(' ')[0]), [durationString]);
    const totalPrice = useMemo(() => (farmhouse.basePrice / 12) * duration, [farmhouse.basePrice, duration]);

    // Memoize callbacks
    const toggleFavorite = useCallback(() => {
        if (favorite) {
            removeFavorite(farmhouse.id);
        } else {
            addFavorite(farmhouse.id);
        }
    }, [favorite, farmhouse.id, addFavorite, removeFavorite]);

    const onScroll = useCallback((event: any) => {
        const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
        if (slideIndex !== activeSlide && slideIndex >= 0 && slideIndex < farmhouse.images.length) {
            setActiveSlide(slideIndex);
        }
    }, [activeSlide, farmhouse.images.length]);

    const handleBookNow = useCallback(() => {
        setIsBookingModalVisible(true);
    }, []);

    const handleModalClose = useCallback(() => {
        setIsBookingModalVisible(false);
    }, []);

    const handleGoBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                removeClippedSubviews={true}
            >
                {/* Image Carousel */}
                <View style={styles.carouselContainer}>
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onScroll={onScroll}
                        scrollEventThrottle={16}
                        decelerationRate="fast"
                        removeClippedSubviews={true}
                    >
                        {farmhouse.images.map((image, index) => (
                            <Image
                                key={index}
                                source={{ uri: image }}
                                style={styles.carouselImage}
                                resizeMode="cover"
                            />
                        ))}
                    </ScrollView>

                    {/* Header Buttons Overlay */}
                    <View style={[styles.headerOverlay, { top: insets.top + 10 }]}>
                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={handleGoBack}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="arrow-back" size={24} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={toggleFavorite}
                            activeOpacity={0.7}
                        >
                            <Ionicons
                                name={favorite ? "heart" : "heart-outline"}
                                size={24}
                                color={favorite ? "#FF385C" : "#fff"}
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Pagination Dots */}
                    <View style={styles.pagination}>
                        {farmhouse.images.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.paginationDot,
                                    index === activeSlide && styles.paginationDotActive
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
                        <StatItem
                            icon="bed-outline"
                            label="Bedrooms"
                            value={`${farmhouse.bedrooms} Bed`}
                        />
                        <StatItem
                            icon="water-outline"
                            label="Bathroom"
                            value={`${farmhouse.bathrooms} Bath`}
                        />
                        <StatItem
                            icon="scan-outline"
                            label="Area"
                            value={`${farmhouse.area} ft²`}
                        />
                    </View>

                    {/* Owner Info */}
                    <View style={styles.ownerContainer}>
                        <Image source={{ uri: farmhouse.owner.image }} style={styles.ownerImage} />
                        <View style={styles.ownerInfo}>
                            <Text style={styles.ownerName}>{farmhouse.owner.name}</Text>
                            <Text style={styles.ownerRole}>{farmhouse.owner.role}</Text>
                        </View>
                        <View style={styles.ownerActions}>
                            <TouchableOpacity style={styles.ownerActionButton} activeOpacity={0.7}>
                                <Ionicons name="chatbubble-ellipses-outline" size={20} color="#FF385C" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.ownerActionButton} activeOpacity={0.7}>
                                <Ionicons name="call-outline" size={20} color="#FF385C" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Amenities */}
                    <Text style={styles.sectionTitle}>Home Facilities</Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.amenitiesScroll}
                        removeClippedSubviews={true}
                    >
                        {farmhouse.amenities.map((amenity, index) => (
                            <AmenityChip key={index} amenity={amenity} />
                        ))}
                    </ScrollView>

                    {/* Description */}
                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{farmhouse.description}</Text>

                    {/* Duration Selection - Modern Pill Style */}
                    <Text style={styles.sectionTitle}>Select Duration</Text>
                    <View style={styles.durationContainer}>
                        {DURATION_OPTIONS.map((option) => (
                            <TouchableOpacity
                                key={option}
                                style={[
                                    styles.durationPill,
                                    durationString === option && styles.durationPillActive
                                ]}
                                onPress={() => setDurationString(option)}
                                activeOpacity={0.7}
                            >
                                <Text style={[
                                    styles.durationPillText,
                                    durationString === option && styles.durationPillTextActive
                                ]}>
                                    {option}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* Footer */}
            <View style={[styles.footer, { paddingBottom: Math.max(20, insets.bottom) }]}>
                <View>
                    <Text style={styles.price}>₹{totalPrice.toLocaleString()}</Text>
                    <Text style={styles.priceUnit}>for {duration} hours</Text>
                </View>
                <TouchableOpacity
                    style={styles.bookButton}
                    onPress={handleBookNow}
                    activeOpacity={0.8}
                >
                    <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
            </View>

            <BookingModal
                visible={isBookingModalVisible}
                onClose={handleModalClose}
                farmhouse={farmhouse}
                initialDuration={duration}
            />
        </View>
    );
};

// Extracted memoized components
const StatItem = React.memo(({ icon, label, value }: { icon: any; label: string; value: string }) => (
    <View style={styles.statItem}>
        <View style={styles.statIconContainer}>
            <Ionicons name={icon} size={24} color="#FF385C" />
        </View>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={styles.statValue}>{value}</Text>
    </View>
));

const AmenityChip = React.memo(({ amenity }: { amenity: string }) => (
    <View style={styles.amenityChip}>
        <Ionicons name="checkmark-circle-outline" size={20} color="#FF385C" style={styles.amenityIcon} />
        <Text style={styles.amenityText}>{amenity}</Text>
    </View>
));

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        paddingBottom: 120,
    },
    carouselContainer: {
        height: 300,
        width: '100%',
        position: 'relative',
    },
    carouselImage: {
        width: width,
        height: 300,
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
        marginBottom: 24,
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
    durationContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    durationPill: {
        flex: 1,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: '#F8F9FA',
        borderWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
    },
    durationPillActive: {
        backgroundColor: '#FFF0F3',
        borderColor: '#FF385C',
    },
    durationPillText: {
        ...Typography.get(14, '500'),
        color: '#666',
    },
    durationPillTextActive: {
        color: '#FF385C',
        // fontWeight: 'bold' // Removed to match BookingModal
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
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
});
