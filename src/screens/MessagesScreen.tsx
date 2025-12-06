import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography } from '../constants/typography';

export const MessagesScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Messages Screen</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
    },
    text: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
});
