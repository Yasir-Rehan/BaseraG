import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { FARMHOUSES, Farmhouse } from '../types/farmhouse';
import { PropertyCard } from '../components/PropertyCard';
import { QuickCategoryPill } from '../components/QuickCategoryPill';
import { FilterModal } from '../components/FilterModal';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';
import { FeaturedSlider } from '../components/FeaturedSlider';
import { PromoBanner } from '../components/PromoBanner';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

const { width } = Dimensions.get('window');

// Enhanced categories with icons
const CATEGORIES = [
    { id: 'all', label: 'All', icon: 'apps' },
    { id: 'verified', label: 'Verified', icon: 'shield-checkmark' },
    { id: 'pool', label: 'Pool', icon: 'water' },
    { id: 'garden', label: 'Garden', icon: 'leaf' },
    { id: 'party', label: 'Party', icon: 'musical-notes' },
    { id: 'pet', label: 'Pet Friendly', icon: 'paw' },
];

export const HomeScreen = () => {
    const navigation = useNavigation<HomeScreenNavigationProp>();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [activeFilters, setActiveFilters] = useState<any>(null);

    const filteredProperties = FARMHOUSES.filter(item => {
        // Category Filter
        let matchesCategory = true;
        if (selectedCategory === 'verified') {
            matchesCategory = item.rating >= 4.5; // Verified = high rating
        } else if (selectedCategory === 'pool') {
            matchesCategory = item.amenities.some(a => a.toLowerCase().includes('pool'));
        } else if (selectedCategory === 'garden') {
            matchesCategory = item.amenities.some(a => a.toLowerCase().includes('garden'));
        } else if (selectedCategory === 'party') {
            matchesCategory = item.amenities.some(a =>
                a.toLowerCase().includes('music') || a.toLowerCase().includes('party')
            );
        } else if (selectedCategory === 'pet') {
            matchesCategory = item.amenities.some(a => a.toLowerCase().includes('pet'));
        }

        // Search Filter
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.location.toLowerCase().includes(searchQuery.toLowerCase());

        // Advanced Filters
        let matchesFilters = true;
        if (activeFilters) {
            if (activeFilters.location && !item.location.toLowerCase().includes(activeFilters.location.toLowerCase())) {
                matchesFilters = false;
            }
            if (activeFilters.bhk && activeFilters.bhk.length > 0) {
                const bhkMatch = activeFilters.bhk.some((bhk: string) => {
                    const bedrooms = parseInt(bhk.split(' ')[0]);
                    return item.bedrooms === bedrooms;
                });
                if (!bhkMatch) matchesFilters = false;
            }
            if (activeFilters.budget) {
                if (activeFilters.budget.min && item.basePrice < parseInt(activeFilters.budget.min)) matchesFilters = false;
                if (activeFilters.budget.max && item.basePrice > parseInt(activeFilters.budget.max)) matchesFilters = false;
            }
            if (activeFilters.amenities && activeFilters.amenities.length > 0) {
                const hasAllAmenities = activeFilters.amenities.every((amenity: string) => item.amenities.includes(amenity));
                if (!hasAllAmenities) matchesFilters = false;
            }
        }

        return matchesCategory && matchesSearch && matchesFilters;
    });

    const renderItem = ({ item }: { item: Farmhouse }) => (
        <PropertyCard farmhouse={item} />
    );

    const ListHeader = () => (
        <View>
            {/* Promo Banner Carousel */}
            <PromoBanner />

            {/* Featured Properties */}
            <FeaturedSlider properties={FARMHOUSES} />

            {/* All Properties Header */}
            <View style={styles.allPropertiesHeader}>
                <Text style={styles.sectionTitle}>All Properties</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                {/* Logo & Location */}
                <View style={styles.headerLeft}>
                    <Image
                        source={require('../../assets/icon.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <View style={styles.locationContainer}>
                        <Text style={styles.locationLabel}>Hyderabad</Text>
                        <Ionicons name="chevron-down" size={14} color={Colors.textSecondary} />
                    </View>
                </View>

                {/* Right Actions */}
                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.headerButton}>
                        <Ionicons name="notifications-outline" size={22} color={Colors.text} />
                        <View style={styles.notificationBadge} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color={Colors.textMuted} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search farmhouses..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholderTextColor={Colors.textMuted}
                    />
                    <TouchableOpacity style={styles.voiceButton}>
                        <Ionicons name="mic-outline" size={20} color={Colors.primary} />
                    </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.filterButton} onPress={() => setIsFilterVisible(true)}>
                    <Ionicons name="options-outline" size={22} color={Colors.text} />
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            <FlatList
                data={filteredProperties}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={ListHeader}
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
        backgroundColor: Colors.background,
    },
    // Header
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 12,
        backgroundColor: Colors.surface,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        width: 36,
        height: 36,
        marginRight: 10,
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationLabel: {
        ...Typography.get(16, '600'),
        color: Colors.text,
        marginRight: 4,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerButton: {
        padding: 10,
        backgroundColor: Colors.surfaceElevated,
        borderRadius: 20,
        position: 'relative',
    },
    notificationBadge: {
        position: 'absolute',
        top: 8,
        right: 10,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.primary,
    },
    // Search
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 12,
        alignItems: 'center',
        backgroundColor: Colors.surface,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceElevated,
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 48,
        marginRight: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        ...Typography.get(15, '400'),
        color: Colors.text,
    },
    voiceButton: {
        padding: 6,
    },
    filterButton: {
        width: 48,
        height: 48,
        backgroundColor: Colors.surfaceElevated,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    // Categories
    categoriesList: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    // All Properties Header
    allPropertiesHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    sectionTitle: {
        ...Typography.get(16, '600'),
        color: Colors.text,
    },
    // List
    listContent: {
        paddingBottom: 20,
    },
});

export default HomeScreen;
