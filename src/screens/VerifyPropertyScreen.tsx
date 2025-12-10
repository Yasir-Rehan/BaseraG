import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';

const { width } = Dimensions.get('window');

const VISIT_FEE_CLASSIC = 1999;
const VISIT_FEE_PREMIUM = 2999;

// Mock Property Category
const PROPERTY_CATEGORY = 'classic'; // 'classic' | 'premium'

export const VerifyPropertyScreen = () => {
    const navigation = useNavigation<any>();
    const [isLoading, setIsLoading] = useState(false);

    // Automation
    const fee = PROPERTY_CATEGORY === 'classic' ? VISIT_FEE_CLASSIC : VISIT_FEE_PREMIUM;
    const categoryName = PROPERTY_CATEGORY === 'classic' ? 'Classic Property' : 'Premium Property';

    // Animation
    const successScale = useRef(new Animated.Value(0)).current;
    const [showSuccess, setShowSuccess] = useState(false);

    const handleBookVisit = () => {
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
                navigation.goBack();
            }, 2500);
        });
    };

    if (showSuccess) {
        return (
            <View style={styles.successContainer}>
                <Animated.View style={[styles.successBox, { transform: [{ scale: successScale }] }]}>
                    <Ionicons name="calendar-outline" size={60} color="#4CAF50" />
                    <Text style={styles.successTitle}>Visit Booked!</Text>
                    <Text style={styles.successText}>Our executive will contact you shortly to schedule the inspection.</Text>
                </Animated.View>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Verify Your Property</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Hero Section */}
                <View style={styles.hero}>
                    <Ionicons name="shield-checkmark" size={64} color="#4CAF50" />
                    <Text style={styles.heroTitle}>Get the Verified Badge</Text>
                    <Text style={styles.heroSubtitle}>Earn trust and get up to 3x more bookings with a verified badge.</Text>
                </View>

                {/* How it works */}
                <Text style={styles.sectionTitle}>How it works</Text>
                <View style={styles.stepsParams}>
                    <View style={styles.stepRow}>
                        <View style={styles.stepIcon}>
                            <Text style={styles.stepNum}>1</Text>
                        </View>
                        <Text style={styles.stepText}>Book a verification visit.</Text>
                    </View>
                    <View style={styles.stepRow}>
                        <View style={styles.stepIcon}>
                            <Text style={styles.stepNum}>2</Text>
                        </View>
                        <Text style={styles.stepText}>Our executive visits your property to inspect amenities.</Text>
                    </View>
                    <View style={styles.stepRow}>
                        <View style={styles.stepIcon}>
                            <Text style={styles.stepNum}>3</Text>
                        </View>
                        <Text style={styles.stepText}>Get verified status within 4-5 business days.</Text>
                    </View>
                </View>

                {/* Automatic Fee Section */}
                <Text style={styles.sectionTitle}>Verification Fee</Text>

                {/* Info Note */}
                <View style={styles.categoryNote}>
                    <Ionicons name="information-circle" size={20} color="#1565C0" />
                    <Text style={styles.categoryNoteText}>
                        Price is automatically decided based on your property category ({categoryName}).
                    </Text>
                </View>

                {/* Active Plan Card */}
                <View style={[styles.typeCard, styles.typeCardActive]}>
                    <Text style={styles.typeName}>{categoryName}</Text>
                    <Text style={styles.typeFee}>₹{fee}</Text>
                    <Text style={styles.typeDesc}>
                        {PROPERTY_CATEGORY === 'classic'
                            ? 'For standard farmhouses and villas.'
                            : 'For luxury estates and large venues.'}
                    </Text>
                    <Ionicons name="checkmark-circle" size={24} color="#4CAF50" style={styles.checkIcon} />
                </View>

                <View style={styles.guaranteeBox}>
                    <Ionicons name="shield-outline" size={24} color="#666" />
                    <Text style={styles.guaranteeText}>
                        One-time non-refundable inspection fee.
                    </Text>
                </View>

            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.bookButton}
                    onPress={handleBookVisit}
                    disabled={isLoading}
                >
                    <Text style={styles.bookButtonText}>
                        {isLoading ? 'Processing...' : `Pay ₹${fee} & Book Visit`}
                    </Text>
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
        alignItems: 'center',
        padding: 20,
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
    content: {
        padding: 20,
    },
    hero: {
        alignItems: 'center',
        paddingVertical: 20,
        marginBottom: 20,
    },
    heroTitle: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginTop: 16,
        marginBottom: 8,
    },
    heroSubtitle: {
        ...Typography.get(16),
        color: '#666',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    sectionTitle: {
        ...Typography.get(18, '600'),
        color: '#333',
        marginBottom: 16,
        marginTop: 10,
    },
    stepsParams: {
        marginBottom: 30,
        backgroundColor: '#f8f9fa',
        borderRadius: 16,
        padding: 20,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    stepIcon: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    stepNum: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    stepText: {
        ...Typography.get(15),
        color: '#333',
        flex: 1,
    },
    categoryNote: {
        flexDirection: 'row',
        backgroundColor: '#E3F2FD',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        marginBottom: 16,
    },
    categoryNoteText: {
        ...Typography.get(14),
        color: '#1565C0',
        marginLeft: 8,
        flex: 1,
    },
    typeCard: {
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 16,
        position: 'relative',
    },
    typeCardActive: {
        borderColor: '#4CAF50',
        backgroundColor: '#E8F5E9',
    },
    typeName: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    typeFee: {
        ...Typography.get(20, 'bold'),
        color: '#4CAF50',
        marginVertical: 4,
    },
    typeDesc: {
        ...Typography.get(14),
        color: '#666',
    },
    checkIcon: {
        position: 'absolute',
        top: 20,
        right: 20,
    },
    guaranteeBox: {
        flexDirection: 'row',
        backgroundColor: '#f5f5f5',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 40,
    },
    guaranteeText: {
        ...Typography.get(12),
        color: '#666',
        marginLeft: 12,
        flex: 1,
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
    },
    bookButton: {
        backgroundColor: '#333',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    bookButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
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
        width: width * 0.8,
        maxWidth: 340,
    },
    successTitle: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginTop: 20,
    },
    successText: {
        ...Typography.get(16),
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 24,
    },
});
