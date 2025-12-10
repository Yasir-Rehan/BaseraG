import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Farmhouse } from '../types/farmhouse';
import { Typography } from '../constants/typography';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Ionicons } from '@expo/vector-icons';

interface FeaturedSliderProps {
    properties: Farmhouse[];
}

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75; // Smaller card

export const FeaturedSlider: React.FC<FeaturedSliderProps> = ({ properties }) => {
    const navigation = useNavigation<NavigationProp>();

    // Filter boosted properties
    const boostedProperties = properties.filter(p => p.isBoosted);

    if (boostedProperties.length === 0) {
        return null;
    }

    const renderItem = ({ item }: { item: Farmhouse }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { farmhouse: item })}
            activeOpacity={0.9}
        >
            <Image source={{ uri: item.images[0] }} style={styles.image} />
            <View style={styles.overlay}>
                <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>FEATURED</Text>
                </View>
            </View>
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{item.name}</Text>
                <View style={styles.row}>
                    <Ionicons name="location-outline" size={14} color="#666" />
                    <Text style={styles.location} numberOfLines={1}>{item.location}</Text>
                </View>
                <View style={styles.footerRow}>
                    <View style={styles.priceRow}>
                        <Text style={styles.price}>₹{item.basePrice}</Text>
                        <Text style={styles.unit}>/12hr</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.viewDetailsButton}
                        onPress={() => navigation.navigate('Details', { farmhouse: item })}
                    >
                        <Text style={styles.viewDetailsText}>View Details</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Featured Properties</Text>
            <FlatList
                data={boostedProperties}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                snapToInterval={CARD_WIDTH + 16}
                decelerationRate="fast"
                snapToAlignment="start"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24, // Increased spacing
        backgroundColor: '#F0F2F5', // Greyish background for the section
        paddingVertical: 20,
    },
    heading: {
        ...Typography.get(16, 'bold'),
        color: '#333',
        paddingHorizontal: 20,
        marginBottom: 16,
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    listContent: {
        paddingHorizontal: 20,
    },
    card: {
        width: CARD_WIDTH,
        backgroundColor: '#fff',
        borderRadius: 12,
        marginRight: 16,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    image: {
        width: '100%',
        height: 150,
        resizeMode: 'cover',
    },
    overlay: {
        position: 'absolute',
        top: 10,
        left: 10,
    },
    badgeContainer: {
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    badgeText: {
        ...Typography.get(10, 'bold'),
        color: '#FFD700', // Gold color for "Featured"
    },
    content: {
        padding: 12,
    },
    title: {
        ...Typography.get(16, 'bold'),
        color: '#333',
        marginBottom: 4,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    location: {
        ...Typography.get(12),
        color: '#666',
        marginLeft: 4,
        flex: 1,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    price: {
        ...Typography.get(16, 'bold'),
        color: '#FF385C',
    },
    unit: {
        ...Typography.get(12),
        color: '#999',
        marginLeft: 2,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    viewDetailsButton: {
        backgroundColor: '#FF385C',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    viewDetailsText: {
        ...Typography.get(12, '600'),
        color: '#fff',
    },
});
