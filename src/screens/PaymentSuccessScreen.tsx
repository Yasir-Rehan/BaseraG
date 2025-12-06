import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Typography } from '../constants/typography';

type PaymentSuccessScreenRouteProp = RouteProp<RootStackParamList, 'PaymentSuccess'>;

export const PaymentSuccessScreen = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<PaymentSuccessScreenRouteProp>();
    const { farmhouse, amount } = route.params;

    const handleDownloadReceipt = () => {
        Alert.alert('Download Receipt', 'Receipt has been downloaded to your device.');
    };

    const handleGoHome = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'Main' }],
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="checkmark" size={40} color="#fff" />
                </View>
                <Text style={styles.title}>Payment Successful!</Text>
                <Text style={styles.message}>
                    You have successfully paid ₹{amount.toLocaleString()} for {farmhouse.name}.
                </Text>

                <View style={styles.detailsCard}>
                    <View style={styles.row}>
                        <Text style={styles.label}>Transaction ID</Text>
                        <Text style={styles.value}>TXN123456789</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Date</Text>
                        <Text style={styles.value}>{new Date().toLocaleDateString()}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Payment Method</Text>
                        <Text style={styles.value}>Credit Card</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.downloadButton} onPress={handleDownloadReceipt}>
                    <Ionicons name="download-outline" size={20} color="#FF385C" style={styles.downloadIcon} />
                    <Text style={styles.downloadText}>Download Receipt</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
                    <Text style={styles.homeButtonText}>Go to Home</Text>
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
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        elevation: 4,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    title: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginBottom: 12,
    },
    message: {
        ...Typography.get(16),
        color: '#666',
        textAlign: 'center',
        marginBottom: 32,
    },
    detailsCard: {
        width: '100%',
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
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
    downloadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderWidth: 1,
        borderColor: '#FF385C',
        borderRadius: 8,
    },
    downloadIcon: {
        marginRight: 8,
    },
    downloadText: {
        ...Typography.get(14, '600'),
        color: '#FF385C',
    },
    footer: {
        padding: 20,
    },
    homeButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    homeButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
});
