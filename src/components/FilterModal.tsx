import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, TextInput, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';

interface FilterModalProps {
    visible: boolean;
    onClose: () => void;
    onApply: (filters: any) => void;
}

const AMENITIES_LIST = [
    'BBQ', 'Gazebo', 'Jacuzzi', 'Pool', 'WiFi', 'Parking', 'Gym', 'Pet Friendly', 'AC', 'Kitchen', 'Beach Access', 'Fireplace', 'Garden'
];

const BHK_TYPES = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK', 'Villa', 'Cottage'];

export const FilterModal: React.FC<FilterModalProps> = ({ visible, onClose, onApply }) => {
    const [location, setLocation] = useState('');
    const [selectedBHK, setSelectedBHK] = useState<string[]>([]);
    const [minBudget, setMinBudget] = useState('');
    const [maxBudget, setMaxBudget] = useState('');
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [isAmenitiesOpen, setIsAmenitiesOpen] = useState(false);

    const toggleBHK = (type: string) => {
        if (selectedBHK.includes(type)) {
            setSelectedBHK(selectedBHK.filter(t => t !== type));
        } else {
            setSelectedBHK([...selectedBHK, type]);
        }
    };

    const toggleAmenity = (amenity: string) => {
        if (selectedAmenities.includes(amenity)) {
            setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
        } else {
            setSelectedAmenities([...selectedAmenities, amenity]);
        }
    };

    const handleApply = () => {
        onApply({
            location,
            bhk: selectedBHK,
            budget: { min: minBudget, max: maxBudget },
            amenities: selectedAmenities
        });
        onClose();
    };

    const handleReset = () => {
        setLocation('');
        setSelectedBHK([]);
        setMinBudget('');
        setMaxBudget('');
        setSelectedAmenities([]);
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Filters</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color="#333" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        {/* Location */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Location</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="location-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter location"
                                    value={location}
                                    onChangeText={setLocation}
                                />
                            </View>
                        </View>

                        {/* BHK Type */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Property Type</Text>
                            <View style={styles.chipContainer}>
                                {BHK_TYPES.map((type) => (
                                    <TouchableOpacity
                                        key={type}
                                        style={[
                                            styles.chip,
                                            selectedBHK.includes(type) && styles.chipSelected
                                        ]}
                                        onPress={() => toggleBHK(type)}
                                    >
                                        <Text style={[
                                            styles.chipText,
                                            selectedBHK.includes(type) && styles.chipTextSelected
                                        ]}>{type}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Budget */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Budget (₹)</Text>
                            <View style={styles.budgetRow}>
                                <View style={[styles.inputContainer, styles.budgetInput]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Min"
                                        keyboardType="numeric"
                                        value={minBudget}
                                        onChangeText={setMinBudget}
                                    />
                                </View>
                                <Text style={styles.budgetSeparator}>-</Text>
                                <View style={[styles.inputContainer, styles.budgetInput]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Max"
                                        keyboardType="numeric"
                                        value={maxBudget}
                                        onChangeText={setMaxBudget}
                                    />
                                </View>
                            </View>
                        </View>

                        {/* Amenities Dropdown */}
                        <View style={styles.section}>
                            <TouchableOpacity
                                style={styles.accordionHeader}
                                onPress={() => setIsAmenitiesOpen(!isAmenitiesOpen)}
                            >
                                <Text style={styles.sectionTitle}>Amenities</Text>
                                <Ionicons
                                    name={isAmenitiesOpen ? "chevron-up" : "chevron-down"}
                                    size={24}
                                    color="#333"
                                />
                            </TouchableOpacity>

                            {isAmenitiesOpen && (
                                <View style={styles.amenitiesList}>
                                    {AMENITIES_LIST.map((amenity) => (
                                        <TouchableOpacity
                                            key={amenity}
                                            style={styles.checkboxRow}
                                            onPress={() => toggleAmenity(amenity)}
                                        >
                                            <View style={[
                                                styles.checkbox,
                                                selectedAmenities.includes(amenity) && styles.checkboxSelected
                                            ]}>
                                                {selectedAmenities.includes(amenity) && (
                                                    <Ionicons name="checkmark" size={14} color="#fff" />
                                                )}
                                            </View>
                                            <Text style={styles.checkboxLabel}>{amenity}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                            {!isAmenitiesOpen && selectedAmenities.length > 0 && (
                                <Text style={styles.selectedCount}>{selectedAmenities.length} selected</Text>
                            )}
                        </View>
                    </ScrollView>

                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
                            <Text style={styles.resetButtonText}>Reset</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
                            <Text style={styles.applyButtonText}>Apply Filters</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        height: '80%',
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
    scrollContent: {
        flex: 1,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        ...Typography.get(16, '600'),
        color: '#333',
        marginBottom: 12,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 48,
        borderWidth: 1,
        borderColor: '#eee',
    },
    inputIcon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        ...Typography.get(14),
        color: '#333',
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    chipSelected: {
        backgroundColor: '#FFF0F3',
        borderColor: '#FF385C',
    },
    chipText: {
        ...Typography.get(14),
        color: '#666',
    },
    chipTextSelected: {
        color: '#FF385C',
        fontWeight: '600',
    },
    budgetRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    budgetInput: {
        flex: 1,
    },
    budgetSeparator: {
        marginHorizontal: 12,
        color: '#666',
        fontWeight: 'bold',
    },
    accordionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    amenitiesList: {
        marginTop: 12,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    checkboxSelected: {
        backgroundColor: '#FF385C',
        borderColor: '#FF385C',
    },
    checkboxLabel: {
        ...Typography.get(14),
        color: '#333',
    },
    selectedCount: {
        ...Typography.get(12),
        color: '#FF385C',
        marginTop: 4,
    },
    footer: {
        flexDirection: 'row',
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    resetButton: {
        flex: 1,
        paddingVertical: 14,
        alignItems: 'center',
        marginRight: 12,
    },
    resetButtonText: {
        ...Typography.get(16, '600'),
        color: '#666',
    },
    applyButton: {
        flex: 2,
        backgroundColor: '#FF385C',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
    },
    applyButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
});
