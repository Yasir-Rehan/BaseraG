import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography } from '../constants/typography';

export const MyBookingsScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>My Bookings Screen</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
});
