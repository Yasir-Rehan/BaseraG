import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Alert, Animated, Dimensions, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Typography } from '../constants/typography';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Common farmhouse amenities
const AMENITIES = [
    { id: 'pool', name: 'Swimming Pool', icon: 'water' },
    { id: 'bbq', name: 'BBQ/Grill', icon: 'flame' },
    { id: 'gazebo', name: 'Gazebo', icon: 'home' },
    { id: 'wifi', name: 'WiFi', icon: 'wifi' },
    { id: 'ac', name: 'Air Conditioning', icon: 'snow' },
    { id: 'parking', name: 'Parking', icon: 'car' },
    { id: 'garden', name: 'Garden', icon: 'leaf' },
    { id: 'jacuzzi', name: 'Jacuzzi', icon: 'water' },
    { id: 'fireplace', name: 'Fireplace', icon: 'flame' },
    { id: 'bonfire', name: 'Bonfire Area', icon: 'bonfire' },
    { id: 'kitchen', name: 'Kitchen', icon: 'restaurant' },
    { id: 'pets', name: 'Pet Friendly', icon: 'paw' },
    { id: 'games', name: 'Indoor Games', icon: 'game-controller' },
    { id: 'sports', name: 'Sports Court', icon: 'basketball' },
    { id: 'projector', name: 'Projector/Theatre', icon: 'tv' },
    { id: 'music', name: 'Music System', icon: 'musical-notes' },
];

interface AmenityState {
    selected: boolean;
    chargedSeparately: boolean;
    price: string;
}

const StepIndicator = ({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) => (
    <View style={styles.stepContainer}>
        <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${(currentStep / totalSteps) * 100}%` }]} />
        </View>
        <Text style={styles.stepText}>Step {currentStep} of {totalSteps}</Text>
    </View>
);

const NumberSelector = ({
    label,
    value,
    onChange,
    min = 0,
    max = 20
}: {
    label: string;
    value: number;
    onChange: (v: number) => void;
    min?: number;
    max?: number;
}) => (
    <View style={styles.numberSelector}>
        <Text style={styles.numberLabel}>{label}</Text>
        <View style={styles.numberControls}>
            <TouchableOpacity
                style={[styles.numberButton, value <= min && styles.numberButtonDisabled]}
                onPress={() => onChange(Math.max(min, value - 1))}
                disabled={value <= min}
            >
                <Ionicons name="remove" size={20} color={value <= min ? '#ccc' : '#333'} />
            </TouchableOpacity>
            <Text style={styles.numberValue}>{value}</Text>
            <TouchableOpacity
                style={[styles.numberButton, value >= max && styles.numberButtonDisabled]}
                onPress={() => onChange(Math.min(max, value + 1))}
                disabled={value >= max}
            >
                <Ionicons name="add" size={20} color={value >= max ? '#ccc' : '#333'} />
            </TouchableOpacity>
        </View>
    </View>
);

export const HostOnboardingScreen = () => {
    const navigation = useNavigation<any>();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    // Step 1: Personal & Location
    const [personalInfo, setPersonalInfo] = useState({
        name: '',
        phone: '',
        address: ''
    });

    // Step 2: Property Details
    const [propertyDetails, setPropertyDetails] = useState({
        bedrooms: 2,
        bathrooms: 2,
        guestLimit: 6,
        guestsAllowed: 6,
        extraGuestCharge: '',
    });

    const [amenities, setAmenities] = useState<Record<string, AmenityState>>(
        AMENITIES.reduce((acc, a) => ({
            ...acc,
            [a.id]: { selected: false, chargedSeparately: false, price: '' }
        }), {})
    );

    // Pricing
    const [pricing, setPricing] = useState({
        weekday12h: '',
        weekday24h: '',
        weekday36h: '',
        weekday48h: '',
        weekend12h: '',
        weekend24h: '',
        weekend36h: '',
        weekend48h: '',
    });

    // Step 3: Commission & Ownership
    const [isOwner, setIsOwner] = useState(true);
    const [bankDetails, setBankDetails] = useState({ accountNumber: '', ifsc: '', accountName: '' });

    // Animation
    const successScale = useRef(new Animated.Value(0)).current;
    const [showSuccess, setShowSuccess] = useState(false);

    const toggleAmenity = (id: string) => {
        setAmenities(prev => ({
            ...prev,
            [id]: { ...prev[id], selected: !prev[id].selected }
        }));
    };

    const toggleAmenityCharging = (id: string) => {
        setAmenities(prev => ({
            ...prev,
            [id]: { ...prev[id], chargedSeparately: !prev[id].chargedSeparately }
        }));
    };

    const setAmenityPrice = (id: string, price: string) => {
        // Only allow numbers
        const numericPrice = price.replace(/[^0-9]/g, '');
        setAmenities(prev => ({
            ...prev,
            [id]: { ...prev[id], price: numericPrice }
        }));
    };

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            handleSubmit();
        }
    };

    const handleSubmit = () => {
        setIsLoading(true);

        setTimeout(() => {
            setIsLoading(false);
            showSuccessAnimation();
        }, 2000);
    };

    const showSuccessAnimation = () => {
        setShowSuccess(true);
        Animated.spring(successScale, {
            toValue: 1,
            friction: 6,
            tension: 40,
            useNativeDriver: true,
        }).start(() => {
            setTimeout(() => {
                navigation.replace('Dashboard');
            }, 2500);
        });
    };

    // Calculate commission preview
    const basePrice = parseFloat(pricing.weekday24h) || 0;
    const commission = basePrice * 0.07;
    const hostEarnings = basePrice - commission;

    const renderStep1 = () => (
        <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Personal Details</Text>
            <Text style={styles.subtitle}>Tell us about yourself</Text>

            <Text style={styles.inputLabel}>Full Name *</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                value={personalInfo.name}
                onChangeText={t => setPersonalInfo({ ...personalInfo, name: t })}
            />

            <Text style={styles.inputLabel}>Phone Number *</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
                value={personalInfo.phone}
                onChangeText={t => setPersonalInfo({ ...personalInfo, phone: t })}
            />

            <Text style={styles.title}>Property Location</Text>
            <Text style={styles.subtitle}>Search and locate your property</Text>

            <Text style={styles.inputLabel}>Property Address *</Text>
            <TextInput
                style={[styles.input, styles.addressInput]}
                placeholder="Start typing your address..."
                value={personalInfo.address}
                onChangeText={t => setPersonalInfo({ ...personalInfo, address: t })}
                multiline
            />

            {/* Map Placeholder */}
            <View style={styles.mapContainer}>
                <View style={styles.mapPlaceholder}>
                    <Ionicons name="map" size={48} color="#999" />
                    <Text style={styles.mapText}>Map will update based on your address</Text>
                    <Text style={styles.mapHint}>Tap on map to adjust pin location</Text>
                </View>
            </View>
        </ScrollView>
    );

    const renderStep2 = () => (
        <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Property Details</Text>
            <Text style={styles.subtitle}>Tell us about your property</Text>

            {/* Room Configuration */}
            <View style={styles.roomsRow}>
                <NumberSelector
                    label="Bedrooms"
                    value={propertyDetails.bedrooms}
                    onChange={(v) => setPropertyDetails({ ...propertyDetails, bedrooms: v })}
                    min={1}
                    max={15}
                />
                <NumberSelector
                    label="Bathrooms"
                    value={propertyDetails.bathrooms}
                    onChange={(v) => setPropertyDetails({ ...propertyDetails, bathrooms: v })}
                    min={1}
                    max={15}
                />
            </View>

            {/* Guest Configuration */}
            <View style={styles.sectionCard}>
                <Text style={styles.sectionTitle}>Guest Capacity</Text>
                <View style={styles.guestRow}>
                    <View style={styles.guestItem}>
                        <Text style={styles.guestLabel}>Guest Limit</Text>
                        <TextInput
                            style={styles.guestInput}
                            placeholder="0"
                            keyboardType="numeric"
                            value={propertyDetails.guestLimit.toString()}
                            onChangeText={t => setPropertyDetails({
                                ...propertyDetails,
                                guestLimit: parseInt(t) || 0
                            })}
                        />
                    </View>
                    <View style={styles.guestItem}>
                        <Text style={styles.guestLabel}>Guests Allowed</Text>
                        <TextInput
                            style={styles.guestInput}
                            placeholder="0"
                            keyboardType="numeric"
                            value={propertyDetails.guestsAllowed.toString()}
                            onChangeText={t => setPropertyDetails({
                                ...propertyDetails,
                                guestsAllowed: parseInt(t) || 0
                            })}
                        />
                    </View>
                </View>
                {propertyDetails.guestLimit !== propertyDetails.guestsAllowed && (
                    <View style={styles.extraGuestRow}>
                        <Text style={styles.extraGuestLabel}>Charge per extra guest (₹)</Text>
                        <TextInput
                            style={styles.extraGuestInput}
                            placeholder="500"
                            keyboardType="numeric"
                            value={propertyDetails.extraGuestCharge}
                            onChangeText={t => setPropertyDetails({
                                ...propertyDetails,
                                extraGuestCharge: t.replace(/[^0-9]/g, '')
                            })}
                        />
                    </View>
                )}
            </View>

            {/* Amenities */}
            <Text style={styles.sectionTitle}>Amenities</Text>
            <Text style={styles.sectionHint}>Tap to select. Toggle for separate pricing.</Text>

            <View style={styles.amenitiesGrid}>
                {AMENITIES.map((amenity) => {
                    const state = amenities[amenity.id];
                    return (
                        <View key={amenity.id} style={styles.amenityItem}>
                            <TouchableOpacity
                                style={[
                                    styles.amenityButton,
                                    state.selected && styles.amenityButtonActive
                                ]}
                                onPress={() => toggleAmenity(amenity.id)}
                            >
                                <Ionicons
                                    name={amenity.icon as any}
                                    size={20}
                                    color={state.selected ? '#FF385C' : '#666'}
                                />
                                <Text style={[
                                    styles.amenityName,
                                    state.selected && styles.amenityNameActive
                                ]}>
                                    {amenity.name}
                                </Text>
                            </TouchableOpacity>

                            {state.selected && (
                                <View style={styles.amenityPricing}>
                                    <View style={styles.amenityToggleRow}>
                                        <Text style={styles.amenityToggleLabel}>
                                            {state.chargedSeparately ? 'Charged' : 'Included'}
                                        </Text>
                                        <Switch
                                            value={state.chargedSeparately}
                                            onValueChange={() => toggleAmenityCharging(amenity.id)}
                                            trackColor={{ false: '#ddd', true: '#FFD1DC' }}
                                            thumbColor={state.chargedSeparately ? '#FF385C' : '#f4f3f4'}
                                        />
                                    </View>
                                    {state.chargedSeparately && (
                                        <TextInput
                                            style={styles.amenityPriceInput}
                                            placeholder="₹ Price"
                                            keyboardType="numeric"
                                            value={state.price}
                                            onChangeText={(t) => setAmenityPrice(amenity.id, t)}
                                        />
                                    )}
                                </View>
                            )}
                        </View>
                    );
                })}
            </View>

            {/* Pricing */}
            <Text style={styles.sectionTitle}>Pricing</Text>
            <Text style={styles.sectionHint}>Type 0 if not applicable (e.g., you only rent for 24h)</Text>

            <Text style={styles.pricingHeader}>Weekday Rates</Text>
            <View style={styles.pricingRow}>
                <View style={styles.priceItem}>
                    <Text style={styles.priceLabel}>12 Hours</Text>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="₹ 0"
                        keyboardType="numeric"
                        value={pricing.weekday12h}
                        onChangeText={t => setPricing({ ...pricing, weekday12h: t.replace(/[^0-9]/g, '') })}
                    />
                </View>
                <View style={styles.priceItem}>
                    <Text style={styles.priceLabel}>24 Hours</Text>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="₹ 0"
                        keyboardType="numeric"
                        value={pricing.weekday24h}
                        onChangeText={t => setPricing({ ...pricing, weekday24h: t.replace(/[^0-9]/g, '') })}
                    />
                </View>
            </View>
            <View style={styles.pricingRow}>
                <View style={styles.priceItem}>
                    <Text style={styles.priceLabel}>36 Hours</Text>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="₹ 0"
                        keyboardType="numeric"
                        value={pricing.weekday36h}
                        onChangeText={t => setPricing({ ...pricing, weekday36h: t.replace(/[^0-9]/g, '') })}
                    />
                </View>
                <View style={styles.priceItem}>
                    <Text style={styles.priceLabel}>48 Hours</Text>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="₹ 0"
                        keyboardType="numeric"
                        value={pricing.weekday48h}
                        onChangeText={t => setPricing({ ...pricing, weekday48h: t.replace(/[^0-9]/g, '') })}
                    />
                </View>
            </View>

            <Text style={styles.pricingHeader}>Weekend Rates</Text>
            <View style={styles.pricingRow}>
                <View style={styles.priceItem}>
                    <Text style={styles.priceLabel}>12 Hours</Text>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="₹ 0"
                        keyboardType="numeric"
                        value={pricing.weekend12h}
                        onChangeText={t => setPricing({ ...pricing, weekend12h: t.replace(/[^0-9]/g, '') })}
                    />
                </View>
                <View style={styles.priceItem}>
                    <Text style={styles.priceLabel}>24 Hours</Text>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="₹ 0"
                        keyboardType="numeric"
                        value={pricing.weekend24h}
                        onChangeText={t => setPricing({ ...pricing, weekend24h: t.replace(/[^0-9]/g, '') })}
                    />
                </View>
            </View>
            <View style={styles.pricingRow}>
                <View style={styles.priceItem}>
                    <Text style={styles.priceLabel}>36 Hours</Text>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="₹ 0"
                        keyboardType="numeric"
                        value={pricing.weekend36h}
                        onChangeText={t => setPricing({ ...pricing, weekend36h: t.replace(/[^0-9]/g, '') })}
                    />
                </View>
                <View style={styles.priceItem}>
                    <Text style={styles.priceLabel}>48 Hours</Text>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="₹ 0"
                        keyboardType="numeric"
                        value={pricing.weekend48h}
                        onChangeText={t => setPricing({ ...pricing, weekend48h: t.replace(/[^0-9]/g, '') })}
                    />
                </View>
            </View>

            <View style={{ height: 40 }} />
        </ScrollView>
    );

    const renderStep3 = () => (
        <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Commission & Verification</Text>

            {/* Commission Structure */}
            <View style={styles.commissionCard}>
                <Text style={styles.commissionTitle}>Our Commission Structure</Text>
                <View style={styles.commissionRate}>
                    <Text style={styles.commissionPercent}>7%</Text>
                    <Text style={styles.commissionLabel}>per booking</Text>
                </View>

                {basePrice > 0 && (
                    <View style={styles.commissionPreview}>
                        <View style={styles.commissionRow}>
                            <Text style={styles.commissionRowLabel}>Guest Pays</Text>
                            <Text style={styles.commissionRowValue}>₹{basePrice.toLocaleString()}</Text>
                        </View>
                        <View style={styles.commissionRow}>
                            <Text style={styles.commissionRowLabel}>Basera Commission (7%)</Text>
                            <Text style={[styles.commissionRowValue, { color: '#999' }]}>-₹{commission.toFixed(0)}</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.commissionRow}>
                            <Text style={styles.commissionRowLabelBold}>You Receive</Text>
                            <Text style={styles.commissionRowValueBold}>₹{hostEarnings.toFixed(0)}</Text>
                        </View>
                    </View>
                )}
            </View>

            {/* Owner Question */}
            <View style={styles.ownerCard}>
                <Text style={styles.ownerQuestion}>Are you the property owner?</Text>
                <View style={styles.ownerToggle}>
                    <TouchableOpacity
                        style={[styles.ownerOption, isOwner && styles.ownerOptionActive]}
                        onPress={() => setIsOwner(true)}
                    >
                        <Text style={[styles.ownerOptionText, isOwner && styles.ownerOptionTextActive]}>
                            Yes, I'm the owner
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.ownerOption, !isOwner && styles.ownerOptionActive]}
                        onPress={() => setIsOwner(false)}
                    >
                        <Text style={[styles.ownerOptionText, !isOwner && styles.ownerOptionTextActive]}>
                            No, I manage it
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {isOwner ? (
                <>
                    {/* Property Proof */}
                    <Text style={styles.sectionTitle}>Property Ownership Proof</Text>
                    <Text style={styles.sectionHint}>Upload utility bill not older than 3 months</Text>

                    <TouchableOpacity style={styles.uploadBox}>
                        <Ionicons name="document-text-outline" size={32} color="#666" />
                        <Text style={styles.uploadText}>Upload Utility Bill</Text>
                        <Text style={styles.uploadHint}>Electricity, Water, or Gas bill</Text>
                    </TouchableOpacity>

                    {/* Bank Details */}
                    <Text style={styles.sectionTitle}>Bank Account Details</Text>
                    <Text style={styles.sectionHint}>For receiving your payouts</Text>

                    <Text style={styles.inputLabel}>Account Holder Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter name as per bank"
                        value={bankDetails.accountName}
                        onChangeText={t => setBankDetails({ ...bankDetails, accountName: t })}
                    />

                    <Text style={styles.inputLabel}>Account Number</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter account number"
                        keyboardType="numeric"
                        value={bankDetails.accountNumber}
                        onChangeText={t => setBankDetails({ ...bankDetails, accountNumber: t })}
                    />

                    <Text style={styles.inputLabel}>IFSC Code</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g., HDFC0001234"
                        autoCapitalize="characters"
                        value={bankDetails.ifsc}
                        onChangeText={t => setBankDetails({ ...bankDetails, ifsc: t.toUpperCase() })}
                    />
                </>
            ) : (
                <View style={styles.managerNote}>
                    <Ionicons name="information-circle" size={24} color="#3B82F6" />
                    <Text style={styles.managerNoteText}>
                        Since you're not the owner, we'll contact you to verify the property details and ownership.
                        Please ensure your contact information is correct.
                    </Text>
                </View>
            )}

            <View style={{ height: 40 }} />
        </ScrollView>
    );

    if (showSuccess) {
        return (
            <View style={styles.successContainer}>
                <Animated.View style={[styles.successBox, { transform: [{ scale: successScale }] }]}>
                    <Ionicons name="checkmark-circle" size={80} color="#16A34A" />
                    <Text style={styles.successTitle}>Details Submitted!</Text>
                    <Text style={styles.successText}>
                        {isOwner
                            ? "Your property is under review. We'll verify and activate it within 24-48 hours."
                            : "We'll call you to verify the property details."
                        }
                    </Text>
                </Animated.View>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Become a Host</Text>
                <View style={{ width: 24 }} />
            </View>

            <StepIndicator currentStep={step} totalSteps={3} />

            <View style={styles.content}>
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3()}
            </View>

            <View style={styles.footer}>
                {step > 1 && (
                    <TouchableOpacity style={styles.backButton} onPress={() => setStep(step - 1)}>
                        <Text style={styles.backButtonText}>Back</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity
                    style={[styles.nextButton, step === 1 && { flex: 1 }]}
                    onPress={handleNext}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <Text style={styles.nextButtonText}>Submitting...</Text>
                    ) : (
                        <Text style={styles.nextButtonText}>
                            {step === 3 ? 'Submit' : 'Next'}
                        </Text>
                    )}
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    headerTitle: {
        ...Typography.get(18, '600'),
        color: '#333',
    },
    stepContainer: {
        padding: 20,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: '#f0f0f0',
        borderRadius: 3,
        marginBottom: 8,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#FF385C',
        borderRadius: 3,
    },
    stepText: {
        ...Typography.get(12, '600'),
        color: '#666',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    title: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginBottom: 8,
    },
    subtitle: {
        ...Typography.get(14),
        color: '#666',
        marginBottom: 24,
    },
    inputLabel: {
        ...Typography.get(14, '600'),
        color: '#333',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#f8f9fa',
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#eee',
        fontSize: 16,
    },
    addressInput: {
        height: 80,
        textAlignVertical: 'top',
    },
    mapContainer: {
        marginTop: 8,
        marginBottom: 20,
    },
    mapPlaceholder: {
        height: 180,
        backgroundColor: '#f0f0f0',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapText: {
        ...Typography.get(14),
        color: '#666',
        marginTop: 12,
    },
    mapHint: {
        ...Typography.get(12),
        color: '#999',
        marginTop: 4,
    },
    // Step 2 styles
    roomsRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 20,
    },
    numberSelector: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#eee',
    },
    numberLabel: {
        ...Typography.get(14, '600'),
        color: '#333',
        marginBottom: 12,
        textAlign: 'center',
    },
    numberControls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
    },
    numberButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    numberButtonDisabled: {
        opacity: 0.3,
    },
    numberValue: {
        ...Typography.get(20, '700'),
        color: '#333',
        minWidth: 30,
        textAlign: 'center',
    },
    sectionCard: {
        backgroundColor: '#f8f9fa',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
    },
    sectionTitle: {
        ...Typography.get(16, '600'),
        color: '#333',
        marginBottom: 8,
    },
    sectionHint: {
        ...Typography.get(12),
        color: '#999',
        marginBottom: 16,
    },
    guestRow: {
        flexDirection: 'row',
        gap: 12,
    },
    guestItem: {
        flex: 1,
    },
    guestLabel: {
        ...Typography.get(12),
        color: '#666',
        marginBottom: 8,
    },
    guestInput: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        textAlign: 'center',
        fontSize: 16,
    },
    extraGuestRow: {
        marginTop: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    extraGuestLabel: {
        ...Typography.get(13),
        color: '#666',
    },
    extraGuestInput: {
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        width: 100,
        textAlign: 'center',
        fontSize: 14,
    },
    amenitiesGrid: {
        gap: 12,
        marginBottom: 24,
    },
    amenityItem: {
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#eee',
        overflow: 'hidden',
    },
    amenityButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        gap: 12,
    },
    amenityButtonActive: {
        backgroundColor: '#FFF0F3',
    },
    amenityName: {
        ...Typography.get(14, '500'),
        color: '#666',
    },
    amenityNameActive: {
        color: '#FF385C',
    },
    amenityPricing: {
        paddingHorizontal: 14,
        paddingBottom: 14,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 12,
    },
    amenityToggleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    amenityToggleLabel: {
        ...Typography.get(12),
        color: '#666',
    },
    amenityPriceInput: {
        marginTop: 10,
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        fontSize: 14,
    },
    pricingHeader: {
        ...Typography.get(14, '600'),
        color: '#FF385C',
        marginBottom: 12,
        marginTop: 8,
    },
    pricingRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 12,
    },
    priceItem: {
        flex: 1,
    },
    priceLabel: {
        ...Typography.get(12),
        color: '#666',
        marginBottom: 6,
    },
    priceInput: {
        backgroundColor: '#f8f9fa',
        padding: 14,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#eee',
        fontSize: 16,
        textAlign: 'center',
    },
    // Step 3 styles
    commissionCard: {
        backgroundColor: '#1a1a1a',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        alignItems: 'center',
    },
    commissionTitle: {
        ...Typography.get(14, '500'),
        color: '#999',
        marginBottom: 12,
    },
    commissionRate: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 20,
    },
    commissionPercent: {
        ...Typography.get(48, 'bold'),
        color: '#FF385C',
    },
    commissionLabel: {
        ...Typography.get(16),
        color: '#999',
        marginLeft: 8,
    },
    commissionPreview: {
        width: '100%',
        backgroundColor: '#333',
        borderRadius: 12,
        padding: 16,
    },
    commissionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    commissionRowLabel: {
        ...Typography.get(14),
        color: '#ccc',
    },
    commissionRowValue: {
        ...Typography.get(14, '600'),
        color: '#fff',
    },
    commissionRowLabelBold: {
        ...Typography.get(14, '600'),
        color: '#fff',
    },
    commissionRowValueBold: {
        ...Typography.get(16, '700'),
        color: '#16A34A',
    },
    divider: {
        height: 1,
        backgroundColor: '#555',
        marginVertical: 8,
    },
    ownerCard: {
        marginBottom: 24,
    },
    ownerQuestion: {
        ...Typography.get(16, '600'),
        color: '#333',
        marginBottom: 12,
    },
    ownerToggle: {
        flexDirection: 'row',
        gap: 12,
    },
    ownerOption: {
        flex: 1,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
    },
    ownerOptionActive: {
        backgroundColor: '#FF385C',
        borderColor: '#FF385C',
    },
    ownerOptionText: {
        ...Typography.get(14, '500'),
        color: '#666',
    },
    ownerOptionTextActive: {
        color: '#fff',
    },
    uploadBox: {
        height: 120,
        backgroundColor: '#f8f9fa',
        borderWidth: 1,
        borderColor: '#ddd',
        borderStyle: 'dashed',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    uploadText: {
        ...Typography.get(14, '600'),
        color: '#666',
        marginTop: 8,
    },
    uploadHint: {
        ...Typography.get(12),
        color: '#999',
        marginTop: 4,
    },
    managerNote: {
        flexDirection: 'row',
        backgroundColor: '#EFF6FF',
        padding: 16,
        borderRadius: 12,
        gap: 12,
        alignItems: 'flex-start',
    },
    managerNoteText: {
        ...Typography.get(14),
        color: '#1E40AF',
        flex: 1,
        lineHeight: 20,
    },
    // Success
    successContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.95)',
    },
    successBox: {
        alignItems: 'center',
        padding: 30,
        backgroundColor: '#fff',
        borderRadius: 24,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        width: width * 0.85,
        maxWidth: 360,
    },
    successTitle: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginTop: 20,
    },
    successText: {
        ...Typography.get(14),
        color: '#666',
        textAlign: 'center',
        marginTop: 12,
        lineHeight: 20,
    },
    // Footer
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        flexDirection: 'row',
        gap: 16,
    },
    backButton: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
    },
    backButtonText: {
        ...Typography.get(16, '600'),
        color: '#333',
    },
    nextButton: {
        flex: 1,
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    nextButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
});
