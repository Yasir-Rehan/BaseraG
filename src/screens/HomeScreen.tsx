import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { FARMHOUSES, Farmhouse } from '../types/farmhouse';
import { PropertyCard } from '../components/PropertyCard';
import { CategoryPill } from '../components/CategoryPill';
import { FilterModal } from '../components/FilterModal';
import { Typography } from '../constants/typography';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

const CATEGORIES = [
    { id: 'all', label: 'All', icon: null },
    { id: 'house', label: 'House', icon: 'home' },
    { id: 'apartment', label: 'Apartment', icon: 'business' },
    { id: 'villa', label: 'Villa', icon: 'star' },
    { id: 'cottage', label: 'Cottage', icon: 'leaf' },
];

export const HomeScreen = () => {
    const navigation = useNavigation<HomeScreenNavigationProp>();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [activeFilters, setActiveFilters] = useState<any>(null);

    const filteredProperties = FARMHOUSES.filter(item => {
        // Category Filter
        const matchesCategory = selectedCategory === 'all' || item.type?.toLowerCase() === selectedCategory;

        // Search Filter
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.location.toLowerCase().includes(searchQuery.toLowerCase());

        // Advanced Filters
        let matchesFilters = true;
        if (activeFilters) {
            // Location
            if (activeFilters.location && !item.location.toLowerCase().includes(activeFilters.location.toLowerCase())) {
                matchesFilters = false;
            }
            // BHK (Assuming type maps to BHK for now or we need to add BHK to Farmhouse type properly if strictly needed, 
            // but for now let's map 'house' -> '2 BHK' etc or just skip if data doesn't have it. 
            // Wait, I didn't add 'bhk' field to Farmhouse, I added 'bedrooms'. 
            // So I should filter by bedrooms. '1 BHK' -> 1 bedroom, etc.)
            if (activeFilters.bhk && activeFilters.bhk.length > 0) {
                const bhkMatch = activeFilters.bhk.some((bhk: string) => {
                    if (bhk === 'Villa') return item.type === 'villa';
                    if (bhk === 'Cottage') return item.type === 'cottage';
                    const bedrooms = parseInt(bhk.split(' ')[0]);
                    return item.bedrooms === bedrooms;
                });
                if (!bhkMatch) matchesFilters = false;
            }
            // Budget
            if (activeFilters.budget) {
                if (activeFilters.budget.min && item.basePrice < parseInt(activeFilters.budget.min)) matchesFilters = false;
                if (activeFilters.budget.max && item.basePrice > parseInt(activeFilters.budget.max)) matchesFilters = false;
            }
            // Amenities
            if (activeFilters.amenities && activeFilters.amenities.length > 0) {
                const hasAllAmenities = activeFilters.amenities.every((amenity: string) => item.amenities.includes(amenity));
                if (!hasAllAmenities) matchesFilters = false;
            }
        }

        return matchesCategory && matchesSearch && matchesFilters;
    });

    const renderItem = ({ item }: { item: Farmhouse }) => (
        <PropertyCard
            property={item}
            onPress={() => navigation.navigate('Details', { farmhouse: item })}
        />
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.locationContainer}>
                    <View style={styles.userIconContainer}>
                        <Ionicons name="person" size={20} color="#999" />
                    </View>
                    <View style={styles.locationTextContainer}>
                        <Text style={styles.locationLabel}>Current Location</Text>
                        <View style={styles.locationRow}>
                            <Text style={styles.locationValue}>Hyderabad, India</Text>
                            <Ionicons name="chevron-down" size={16} color="#333" />
                        </View>
                    </View>
                </View>
                <TouchableOpacity style={styles.notificationButton}>
                    <Ionicons name="notifications-outline" size={24} color="#333" />
                    <View style={styles.notificationBadge} />
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search properties..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholderTextColor="#999"
                    />
                </View>
                <TouchableOpacity style={styles.filterButton} onPress={() => setIsFilterVisible(true)}>
                    <Ionicons name="options-outline" size={24} color="#333" />
                </TouchableOpacity>
            </View>

            <View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesList}>
                    {CATEGORIES.map((cat) => (
                        <CategoryPill
                            key={cat.id}
                            label={cat.label}
                            iconName={cat.icon as any}
                            isSelected={selectedCategory === cat.id}
                            onPress={() => setSelectedCategory(cat.id)}
                        />
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={filteredProperties}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            <FilterModal
                visible={isFilterVisible}
                onClose={() => setIsFilterVisible(false)}
                onApply={setActiveFilters}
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
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    locationTextContainer: {
        justifyContent: 'center',
    },
    locationLabel: {
        ...Typography.get(12, '400'),
        color: '#666',
        marginBottom: 2,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationValue: {
        ...Typography.get(14, '600'),
        color: '#333',
        // marginHorizontal: 4, // Removed for alignment
    },
    notificationButton: {
        padding: 8,
        backgroundColor: '#fff',
        borderRadius: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    notificationBadge: {
        position: 'absolute',
        top: 8,
        right: 10,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FF385C',
    },
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginBottom: 20,
        alignItems: 'center',
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 50,
        marginRight: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        ...Typography.get(15, '400'),
        color: '#333',
    },
    filterButton: {
        width: 50,
        height: 50,
        backgroundColor: '#fff',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    categoriesList: {
        paddingHorizontal: 20,
        paddingBottom: 16,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
});
