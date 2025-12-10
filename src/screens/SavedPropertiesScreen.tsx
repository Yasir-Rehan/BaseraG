import React, { useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { useFavorites } from '../context/FavoritesContext';
import { FARMHOUSES, Farmhouse } from '../types/farmhouse';
import { PropertyCard } from '../components/PropertyCard';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type SavedPropertiesNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const SavedPropertiesScreen = () => {
    const navigation = useNavigation<SavedPropertiesNavigationProp>();
    const { favorites } = useFavorites();

    const savedProperties = FARMHOUSES.filter(property => favorites.includes(property.id));

    const renderItem = useCallback(({ item }: { item: Farmhouse }) => (
        <PropertyCard farmhouse={item} />
    ), []);

    const keyExtractor = useCallback((item: Farmhouse) => item.id, []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Saved Properties</Text>
            </View>
            {savedProperties.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="heart-outline" size={64} color="#ccc" />
                    <Text style={styles.emptyText}>No saved properties yet.</Text>
                </View>
            ) : (
                <FlatList
                    data={savedProperties}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    removeClippedSubviews={true}
                    maxToRenderPerBatch={5}
                    windowSize={5}
                />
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
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    backButton: {
        marginRight: 16,
    },
    headerTitle: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
    listContent: {
        padding: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        ...Typography.get(16),
        color: '#666',
        marginTop: 16,
    },
});
