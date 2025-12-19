import React, { useState, useRef, useCallback, memo } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Farmhouse } from '../types/farmhouse';
import { Typography } from '../constants/typography';
import { useFavorites } from '../context/FavoritesContext';
import { useNavigation } from '@react-navigation/native';

interface PropertyCardProps {
    farmhouse: Farmhouse;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 40;

const PropertyCardComponent: React.FC<PropertyCardProps> = ({ farmhouse }) => {
    if (!farmhouse) return null;
    const navigation = useNavigation<any>();
    const [activeSlide, setActiveSlide] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;

    // Safely access favorites context
    let favorite = false;
    let toggleFavorite = () => { };

    try {
        const favoritesContext = useFavorites();
        if (favoritesContext) {
            const { isFavorite, addFavorite, removeFavorite } = favoritesContext;
            favorite = isFavorite ? isFavorite(farmhouse.id) : false;

            toggleFavorite = () => {
                if (favorite) {
                    removeFavorite(farmhouse.id);
                } else {
                    addFavorite(farmhouse.id);
                }
            };
        }
    } catch (e) {
        console.warn("FavoritesContext not available");
    }

    const handlePress = useCallback(() => {
        if (navigation) {
            navigation.navigate('Details', { farmhouse });
        }
    }, [navigation, farmhouse]);

    const onScroll = useCallback((event: any) => {
        const slide = Math.round(event.nativeEvent.contentOffset.x / CARD_WIDTH);
        if (slide !== activeSlide && slide >= 0 && slide < farmhouse.images.length) {
            setActiveSlide(slide);
        }
    }, [activeSlide, farmhouse.images.length]);

    return (
        <View style={styles.cardContainer}>
            {/* Image Slider */}
            <View style={styles.imageContainer}>
                <Animated.ScrollView
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: false, listener: onScroll }
                    )}
                    scrollEventThrottle={16}
                    // STRICT PAGING: snap exactly to card width, deceleration fast
                    snapToInterval={CARD_WIDTH}
                    decelerationRate="fast"
                    disableIntervalMomentum={true}
                    nestedScrollEnabled={true}
                >
                    {farmhouse.images.map((image, index) => (
                        <TouchableOpacity key={index} onPress={handlePress} activeOpacity={0.9}>
                            <Image
                                source={{ uri: image }}
                                style={styles.cardImage}
                            />
                        </TouchableOpacity>
                    ))}
                </Animated.ScrollView>

                {/* Pagination Dots */}
                <View style={styles.pagination}>
                    {farmhouse.images.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                activeSlide === index ? styles.activeDot : null
                            ]}
                        />
                    ))}
                </View>

                {/* Favorite Button */}
                <TouchableOpacity
                    style={styles.favButton}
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

            {/* Content */}
            <Pressable style={styles.contentContainer} onPress={handlePress}>
                <View style={styles.row}>
                    <Text style={styles.name}>{farmhouse.name}</Text>
                    <View style={styles.ratingContainer}>
                        <Ionicons name="star" size={14} color="#333" />
                        <Text style={styles.rating}>{farmhouse.rating}</Text>
                    </View>
                </View>

                <Text style={styles.location}>{farmhouse.location}</Text>

                <View style={styles.footerRow}>
                    <Text style={styles.price}>
                        ₹{farmhouse.basePrice.toLocaleString()}
                        <Text style={styles.priceUnit}> / 12h</Text>
                    </Text>
                    <TouchableOpacity style={styles.viewDetailsButton} onPress={handlePress}>
                        <Text style={styles.viewDetailsText}>View Details</Text>
                    </TouchableOpacity>
                </View>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        marginBottom: 24,
        alignSelf: 'center',
        width: CARD_WIDTH,
        backgroundColor: '#fff',
        borderRadius: 16,
        elevation: 4, // Restored shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        paddingBottom: 16, // Padding for content
        overflow: 'visible', // Ensure shadows are visible
    },
    imageContainer: {
        height: CARD_WIDTH * (9 / 16),
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        // Removed bottom radius to merge with card content
        overflow: 'hidden',
        marginBottom: 12,
        position: 'relative',
        backgroundColor: '#eee',
    },
    cardImage: {
        width: CARD_WIDTH,
        height: '100%',
        resizeMode: 'cover',
    },
    pagination: {
        position: 'absolute',
        bottom: 12,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        marginHorizontal: 4,
    },
    activeDot: {
        backgroundColor: '#fff',
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    favButton: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentContainer: {
        paddingHorizontal: 16, // Added padding for content
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    name: {
        ...Typography.get(18, 'bold'), // Increased size
        color: '#333',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        marginLeft: 4,
        ...Typography.get(14, '600'),
        color: '#333',
    },
    location: {
        ...Typography.get(14),
        color: '#666',
        marginBottom: 8,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    price: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    priceUnit: {
        fontWeight: 'normal',
        fontSize: 14,
        color: '#666',
    },
    viewDetailsButton: {
        backgroundColor: '#FF385C',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    viewDetailsText: {
        ...Typography.get(14, '600'),
        color: '#fff',
    },
});

export const PropertyCard = memo(PropertyCardComponent);
export default PropertyCard;
