import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Farmhouse } from '../types/farmhouse';
import { Typography } from '../constants/typography';

interface PropertyCardProps {
    property: Farmhouse;
    onPress: () => void;
}

import { useFavorites } from '../context/FavoritesContext';

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onPress }) => {
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const favorite = isFavorite(property.id);

    const toggleFavorite = () => {
        if (favorite) {
            removeFavorite(property.id);
        } else {
            addFavorite(property.id);
        }
    };

    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{ uri: property.images[0] }} style={styles.image} />
            <TouchableOpacity style={styles.favoriteButton} onPress={toggleFavorite}>
                <Ionicons name={favorite ? "heart" : "heart-outline"} size={24} color={favorite ? "#FF385C" : "#fff"} />
            </TouchableOpacity>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>{property.name}</Text>
                    <View style={styles.ratingContainer}>
                        <Ionicons name="star" size={16} color="#FF385C" />
                        <Text style={styles.rating}>{property.rating}</Text>
                        <Text style={styles.trips}>(32 Trips)</Text>
                    </View>
                </View>
                <Text style={styles.details}>With BBQ Setup</Text>
                <View style={styles.footer}>
                    <Text style={styles.price}>
                        ₹{property.basePrice}<Text style={styles.priceUnit}>/day</Text>
                    </Text>
                    <TouchableOpacity style={styles.button} onPress={onPress}>
                        <Text style={styles.buttonText}>View Details</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 20,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    image: {
        width: '100%',
        height: 200,
    },
    favoriteButton: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 20,
        padding: 8,
    },
    content: {
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 4,
    },
    title: {
        ...Typography.get(18, 'bold'),
        color: '#333',
        flex: 1,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        ...Typography.get(14, 'bold'),
        color: '#333',
        marginLeft: 4,
    },
    trips: {
        ...Typography.get(14, '400'),
        color: '#666',
        marginLeft: 4,
    },
    details: {
        ...Typography.get(14, '400'),
        color: '#666',
        marginBottom: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    priceUnit: {
        ...Typography.get(14, '400'),
        color: '#666',
    },
    button: {
        backgroundColor: '#FF385C',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
    },
    buttonText: {
        ...Typography.get(14, 'bold'),
        color: '#fff',
    },
});
