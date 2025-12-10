import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Switch, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '../constants/typography';
import { FARMHOUSES } from '../types/farmhouse';
import { Ionicons } from '@expo/vector-icons';

export const AdminScreen = () => {
    // In a real app, this would come from a backend or global store.
    // For now, we initialize state with the mock data.
    const [properties, setProperties] = useState(FARMHOUSES);

    const toggleBoost = (id: string, currentValue: boolean) => {
        const updatedProperties = properties.map(p =>
            p.id === id ? { ...p, isBoosted: !currentValue } : p
        );
        setProperties(updatedProperties);

        // Update the original mock array 'in-place' so other screens see it (hacky but works for demo)
        const originalIndex = FARMHOUSES.findIndex(p => p.id === id);
        if (originalIndex !== -1) {
            FARMHOUSES[originalIndex].isBoosted = !currentValue;
        }

        Alert.alert("Success", `Property ${!currentValue ? 'boosted' : 'unboosted'} successfully!`);
    };

    const renderItem = ({ item }: { item: typeof FARMHOUSES[0] }) => (
        <View style={styles.card}>
            <Image source={{ uri: item.images[0] }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.location}>{item.location}</Text>
            </View>
            <View style={styles.action}>
                <Text style={styles.label}>Featured</Text>
                <Switch
                    value={item.isBoosted || false}
                    onValueChange={() => toggleBoost(item.id, item.isBoosted || false)}
                    trackColor={{ false: '#767577', true: '#FF385C' }}
                    thumbColor={'#f4f3f4'}
                />
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Admin Dashboard</Text>
            </View>
            <FlatList
                data={properties}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        padding: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
    listContent: {
        padding: 20,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 8,
        marginRight: 12,
    },
    info: {
        flex: 1,
    },
    name: {
        ...Typography.get(16, '600'),
        color: '#333',
        marginBottom: 4,
    },
    location: {
        ...Typography.get(12),
        color: '#666',
    },
    action: {
        alignItems: 'center',
    },
    label: {
        ...Typography.get(10, 'bold'),
        color: '#999',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
});
