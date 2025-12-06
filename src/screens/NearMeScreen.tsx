import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { FARMHOUSES } from '../types/farmhouse';
import { PropertyCard } from '../components/PropertyCard';
import { Typography } from '../constants/typography';
import { Ionicons } from '@expo/vector-icons';

// Mock function to add random distance
const getPropertiesWithDistance = () => {
    return FARMHOUSES.map(item => ({
        ...item,
        distance: (Math.random() * 10 + 1).toFixed(1) // Random distance between 1 and 11 km
    })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
};

export const NearMeScreen = () => {
    const navigation = useNavigation<any>();
    const properties = getPropertiesWithDistance();

    const renderItem = ({ item }: { item: any }) => (
        <View>
            <PropertyCard
                property={item}
                onPress={() => navigation.navigate('Details', { farmhouse: item })}
            />
            <View style={styles.distanceTag}>
                <Ionicons name="location" size={12} color="#fff" />
                <Text style={styles.distanceText}>{item.distance} km away</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Near Me</Text>
                    <Text style={styles.headerSubtitle}>Properties around your location</Text>
                </View>
                <TouchableOpacity style={styles.mapButton}>
                    <Ionicons name="map-outline" size={20} color="#FF385C" />
                    <Text style={styles.mapButtonText}>Map View</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={properties}
                renderItem={renderItem}
                keyExtractor={item => item.id}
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        ...Typography.get(24, 'bold'),
        color: '#333',
    },
    headerSubtitle: {
        ...Typography.get(14),
        color: '#666',
        marginTop: 2,
    },
    mapButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF0F3',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
    },
    mapButtonText: {
        ...Typography.get(12, 'bold'),
        color: '#FF385C',
        marginLeft: 4,
    },
    listContent: {
        padding: 20,
    },
    distanceTag: {
        position: 'absolute',
        top: 16,
        left: 16,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    distanceText: {
        ...Typography.get(12, '600'),
        color: '#fff',
        marginLeft: 4,
    },
});
