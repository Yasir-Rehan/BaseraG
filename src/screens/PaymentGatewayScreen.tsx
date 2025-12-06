import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Typography } from '../constants/typography';

type PaymentGatewayScreenRouteProp = RouteProp<RootStackParamList, 'PaymentGateway'>;

export const PaymentGatewayScreen = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<PaymentGatewayScreenRouteProp>();
    const { amount, farmhouse } = route.params;

    useEffect(() => {
        // Simulate payment processing
        const timer = setTimeout(() => {
            navigation.replace('PaymentSuccess', { farmhouse, amount });
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#FF385C" />
            <Text style={styles.text}>Processing Payment...</Text>
            <Text style={styles.amount}>₹{amount.toLocaleString()}</Text>
            <Text style={styles.subtext}>Please do not close this screen</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        ...Typography.get(18, 'bold'),
        color: '#333',
        marginTop: 20,
    },
    amount: {
        ...Typography.get(24, 'bold'),
        color: '#FF385C',
        marginTop: 8,
    },
    subtext: {
        ...Typography.get(14),
        color: '#666',
        marginTop: 8,
    },
});
