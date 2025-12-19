import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Typography } from '../constants/typography';

type PaymentBreakdownScreenRouteProp = RouteProp<RootStackParamList, 'PaymentBreakdown'>;

export const PaymentBreakdownScreen = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<PaymentBreakdownScreenRouteProp>();
    const { farmhouse } = route.params;

    // Mock calculation
    const basePrice = farmhouse.basePrice;
    const serviceFee = basePrice * 0.10;
    const taxes = basePrice * 0.18;
    const total = basePrice + serviceFee + taxes;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Payment Breakdown</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Property Summary */}
                <View style={styles.propertyCard}>
                    <Image source={{ uri: farmhouse.images[0] }} style={styles.propertyImage} />
                    <View style={styles.propertyInfo}>
                        <Text style={styles.propertyName}>{farmhouse.name}</Text>
                        <Text style={styles.propertyLocation}>{farmhouse.location}</Text>
                        <View style={styles.ratingRow}>
                            <Ionicons name="star" size={14} color="#FF385C" />
                            <Text style={styles.ratingText}>{farmhouse.rating}</Text>
                        </View>
                    </View>
                </View>

                {/* Breakdown */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Price Details</Text>
                    <View style={styles.row}>
                        <Text style={styles.label}>Rent (1 Month)</Text>
                        <Text style={styles.value}>₹{basePrice.toLocaleString()}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Service Fee (10%)</Text>
                        <Text style={styles.value}>₹{serviceFee.toLocaleString()}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Taxes (18% GST)</Text>
                        <Text style={styles.value}>₹{taxes.toLocaleString()}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total Amount</Text>
                        <Text style={styles.totalValue}>₹{total.toLocaleString()}</Text>
                    </View>
                </View>

                {/* Payment Method Stub */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Payment Method</Text>
                    <View style={styles.paymentMethod}>
                        <Ionicons name="card-outline" size={24} color="#333" />
                        <Text style={styles.paymentText}>Credit / Debit Card</Text>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.payButton}
                    onPress={() => navigation.navigate('PaymentGateway', { amount: total, farmhouse })}
                >
                    <Text style={styles.payButtonText}>Proceed to Pay ₹{total.toLocaleString()}</Text>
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
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    content: {
        padding: 20,
    },
    propertyCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 24,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    propertyImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 12,
    },
    propertyInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    propertyName: {
        ...Typography.get(16, 'bold'),
        color: '#333',
        marginBottom: 4,
    },
    propertyLocation: {
        ...Typography.get(12),
        color: '#666',
        marginBottom: 4,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        ...Typography.get(12, 'bold'),
        color: '#333',
        marginLeft: 4,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        ...Typography.get(16, 'bold'),
        color: '#333',
        marginBottom: 16,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    label: {
        ...Typography.get(14),
        color: '#666',
    },
    value: {
        ...Typography.get(14, '600'),
        color: '#333',
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 12,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalLabel: {
        ...Typography.get(16, 'bold'),
        color: '#333',
    },
    totalValue: {
        ...Typography.get(18, 'bold'),
        color: '#FF385C',
    },
    paymentMethod: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#eee',
    },
    paymentText: {
        flex: 1,
        marginLeft: 12,
        ...Typography.get(14, '600'),
        color: '#333',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    payButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    payButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
});
