import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';

const { width } = Dimensions.get('window');

const PLAN_CLASSIC = 799;
const PLAN_PREMIUM = 1499;

export const BoostListingScreen = () => {
    const navigation = useNavigation<any>();
    // Mock Property Category
    const PROPERTY_CATEGORY = 'classic'; // Change to 'premium' to test
    const [selectedPlan] = useState<'classic' | 'premium'>(PROPERTY_CATEGORY);
    const [weeks, setWeeks] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    // Animation
    const successScale = useRef(new Animated.Value(0)).current;
    const [showSuccess, setShowSuccess] = useState(false);

    const planPrice = selectedPlan === 'classic' ? PLAN_CLASSIC : PLAN_PREMIUM;
    const totalCost = planPrice * weeks;

    const handlePay = () => {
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
                    <Ionicons name="rocket" size={60} color="#FF385C" />
                    <Text style={styles.successTitle}>Boost Activated!</Text>
                    <Text style={styles.successText}>Your property will now appear in top results for {weeks} week{weeks > 1 ? 's' : ''}.</Text>
                </Animated.View>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Boost Your Listing</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.subtitle}>Get more visibility and bookings by boosting your property.</Text>

                {/* Plan Display (Fixed based on Category) */}
                <Text style={styles.sectionTitle}>Your Boost Plan</Text>
                <View style={[styles.planCard, styles.planCardActive]}>
                    <View style={styles.planHeader}>
                        <Text style={styles.planName}>
                            {selectedPlan === 'classic' ? 'Classic Boost' : 'Premium Boost'}
                        </Text>
                        <Text style={styles.planPrice}>₹{planPrice}/wk</Text>
                    </View>
                    <Text style={styles.planDesc}>• Top placement in search results</Text>
                    <Text style={styles.planDesc}>• "Featured" badge on listing</Text>
                    {selectedPlan === 'premium' && (
                        <Text style={styles.planDesc}>• Social Media shoutout included</Text>
                    )}
                    <Ionicons name="lock-closed" size={20} color="#FF385C" style={styles.checkIcon} />
                </View>
                <Text style={styles.categoryNote}>
                    *Price determined by your property category ({selectedPlan === 'classic' ? 'Standard' : 'Luxury'}).
                </Text>

                {/* Duration */}
                <Text style={styles.sectionTitle}>Duration (Weeks)</Text>
                <View style={styles.durationContainer}>
                    <TouchableOpacity
                        style={styles.counterBtn}
                        onPress={() => setWeeks(Math.max(1, weeks - 1))}
                    >
                        <Ionicons name="remove" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.weekCount}>{weeks}</Text>
                    <TouchableOpacity
                        style={styles.counterBtn}
                        onPress={() => setWeeks(weeks + 1)}
                    >
                        <Ionicons name="add" size={24} color="#333" />
                    </TouchableOpacity>
                </View>

                {/* Summary */}
                <View style={styles.summaryContainer}>
                    <View style={styles.row}>
                        <Text style={styles.summaryLabel}>Plan</Text>
                        <Text style={styles.summaryValue}>{selectedPlan === 'classic' ? 'Classic' : 'Premium'}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.summaryLabel}>Duration</Text>
                        <Text style={styles.summaryValue}>{weeks} Week{weeks > 1 ? 's' : ''}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.row}>
                        <Text style={styles.totalLabel}>Total Pay</Text>
                        <Text style={styles.totalValue}>₹{totalCost}</Text>
                    </View>
                </View>

            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.payButton}
                    onPress={handlePay}
                    disabled={isLoading}
                >
                    <Text style={styles.payButtonText}>
                        {isLoading ? 'Processing...' : `Pay ₹${totalCost} & Boost`}
                    </Text>
                </TouchableOpacity>
            </View>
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
    subtitle: {
        ...Typography.get(16),
        color: '#666',
        marginBottom: 24,
    },
    sectionTitle: {
        ...Typography.get(18, '600'),
        color: '#333',
        marginBottom: 16,
        marginTop: 8,
    },
    planCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: 'transparent',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        position: 'relative',
    },
    planCardActive: {
        borderColor: '#FF385C',
        backgroundColor: '#FFF0F3',
    },
    planHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    planName: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    planPrice: {
        ...Typography.get(18, 'bold'),
        color: '#FF385C',
    },
    planDesc: {
        ...Typography.get(14),
        color: '#666',
        marginBottom: 4,
    },
    checkIcon: {
        position: 'absolute',
        top: 10,
        right: 10,
    },
    durationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
    },
    counterBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    weekCount: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginHorizontal: 24,
    },
    summaryContainer: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginBottom: 40,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    summaryLabel: {
        ...Typography.get(16),
        color: '#666',
    },
    summaryValue: {
        ...Typography.get(16, '600'),
        color: '#333',
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 12,
    },
    totalLabel: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    totalValue: {
        ...Typography.get(24, 'bold'),
        color: '#FF385C',
    },
    footer: {
        padding: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    payButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    payButtonText: {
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
    categoryNote: {
        ...Typography.get(12),
        color: '#999',
        fontStyle: 'italic',
        marginTop: 8,
        marginBottom: 24,
    },
});
