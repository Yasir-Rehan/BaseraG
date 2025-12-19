import React, { useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useFavorites } from '../context/FavoritesContext';
import { FARMHOUSES, Farmhouse } from '../types/farmhouse';
import { PropertyCard } from '../components/PropertyCard';
import { Typography } from '../constants/typography';
import { Ionicons } from '@expo/vector-icons';

export const FavoritesScreen = () => {
    const navigation = useNavigation<any>();
    const { favorites } = useFavorites();

    const favoriteProperties = FARMHOUSES.filter(item => favorites.includes(item.id));

    const renderItem = useCallback(({ item }: { item: Farmhouse }) => (
        <PropertyCard farmhouse={item} />
    ), []);

    const keyExtractor = useCallback((item: Farmhouse) => item.id, []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 12 }}>
                        <Ionicons name="arrow-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Favorites</Text>
                </View>
            </View>

            {favoriteProperties.length > 0 ? (
                <FlatList
                    data={favoriteProperties}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    removeClippedSubviews={true}
                    maxToRenderPerBatch={5}
                    windowSize={5}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Ionicons name="heart-outline" size={64} color="#ccc" />
                    <Text style={styles.emptyText}>No favorites yet</Text>
                    <Text style={styles.emptySubtext}>Start exploring and save your favorite properties here.</Text>
                    <TouchableOpacity style={styles.exploreButton} onPress={() => navigation.navigate('Home')}>
                        <Text style={styles.exploreButtonText}>Explore Properties</Text>
                    </TouchableOpacity>
                </View>
            )}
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
        ...Typography.get(24, 'bold'),
        color: '#333',
    },
    listContent: {
        padding: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        ...Typography.get(20, 'bold'),
        color: '#333',
        marginTop: 16,
        marginBottom: 8,
    },
    emptySubtext: {
        ...Typography.get(16),
        color: '#666',
        textAlign: 'center',
        marginBottom: 32,
    },
    exploreButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 12,
    },
    exploreButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
});
