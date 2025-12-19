import React, { useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { FARMHOUSES } from '../types/farmhouse';
import { PropertyCard } from '../components/PropertyCard';
import { Typography } from '../constants/typography';
import { Ionicons } from '@expo/vector-icons';

export const NearMeScreen = () => {
    const navigation = useNavigation<any>();

    // Memoize properties with distance
    const properties = useMemo(() => {
        return FARMHOUSES.map(item => ({
            ...item,
            distance: (Math.random() * 10 + 1).toFixed(1)
        })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    }, []);

    const renderItem = useCallback(({ item }: { item: any }) => (
        <View>
            <PropertyCard farmhouse={item} />
            <View style={styles.distanceTag}>
                <Ionicons name="location" size={12} color="#fff" />
                <Text style={styles.distanceText}>{item.distance} km away</Text>
            </View>
        </View>
    ), []);

    const keyExtractor = useCallback((item: any) => item.id, []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Near Me</Text>
                    <Text style={styles.headerSubtitle}>Properties around your location</Text>
                </View>
                <TouchableOpacity style={styles.mapButton} activeOpacity={0.7}>
                    <Ionicons name="map-outline" size={20} color="#FF385C" />
                    <Text style={styles.mapButtonText}>Map View</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={properties}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                removeClippedSubviews={true}
                maxToRenderPerBatch={5}
                windowSize={5}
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
    },
    backButton: {
        marginRight: 12,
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
