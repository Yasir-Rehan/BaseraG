import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Typography } from '../constants/typography';
import { Farmhouse } from '../types/farmhouse';

type BookVisitScreenRouteProp = RouteProp<RootStackParamList, 'BookVisit'>;

export const BookVisitScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<BookVisitScreenRouteProp>();
    const { farmhouse } = route.params;

    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    // Mock dates for the next 7 days
    const dates = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return d;
    });

    const times = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

    const handleBook = () => {
        if (!selectedDate || !selectedTime) {
            Alert.alert('Selection Required', 'Please select a date and time for your visit.');
            return;
        }

        // Mock booking confirmation
        Alert.alert(
            'Booking Confirmed!',
            `Your visit to ${farmhouse.name} is scheduled for ${selectedDate.toDateString()} at ${selectedTime}. We have sent you a reminder notification.`,
            [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]
        );

        // Here we would schedule a local notification
        // scheduleNotification(farmhouse.name, selectedDate, selectedTime);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Book Visit</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.propertySummary}>
                    <Text style={styles.propertyName}>{farmhouse.name}</Text>
                    <Text style={styles.propertyLocation}>{farmhouse.location}</Text>
                </View>

                <Text style={styles.sectionTitle}>Select Date</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datesScroll}>
                    {dates.map((date, index) => {
                        const isSelected = selectedDate?.toDateString() === date.toDateString();
                        return (
                            <TouchableOpacity
                                key={index}
                                style={[styles.dateCard, isSelected && styles.dateCardSelected]}
                                onPress={() => setSelectedDate(date)}
                            >
                                <Text style={[styles.dayText, isSelected && styles.textSelected]}>
                                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                </Text>
                                <Text style={[styles.dateText, isSelected && styles.textSelected]}>
                                    {date.getDate()}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                <Text style={styles.sectionTitle}>Select Time</Text>
                <View style={styles.timesGrid}>
                    {times.map((time, index) => {
                        const isSelected = selectedTime === time;
                        return (
                            <TouchableOpacity
                                key={index}
                                style={[styles.timeChip, isSelected && styles.timeChipSelected]}
                                onPress={() => setSelectedTime(time)}
                            >
                                <Text style={[styles.timeText, isSelected && styles.textSelected]}>{time}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <View style={styles.noteContainer}>
                    <Ionicons name="information-circle-outline" size={20} color="#666" />
                    <Text style={styles.noteText}>
                        You will receive a reminder notification 1 hour before your visit.
                    </Text>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.confirmButton} onPress={handleBook}>
                    <Text style={styles.confirmButtonText}>Confirm Booking</Text>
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
    propertySummary: {
        marginBottom: 30,
    },
    propertyName: {
        ...Typography.get(20, 'bold'),
        color: '#333',
        marginBottom: 4,
    },
    propertyLocation: {
        ...Typography.get(14),
        color: '#666',
    },
    sectionTitle: {
        ...Typography.get(16, 'bold'),
        color: '#333',
        marginBottom: 16,
    },
    datesScroll: {
        marginBottom: 30,
    },
    dateCard: {
        width: 60,
        height: 80,
        borderRadius: 12,
        backgroundColor: '#f8f9fa',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#eee',
    },
    dateCardSelected: {
        backgroundColor: '#FF385C',
        borderColor: '#FF385C',
    },
    dayText: {
        ...Typography.get(12),
        color: '#666',
        marginBottom: 4,
    },
    dateText: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    textSelected: {
        color: '#fff',
    },
    timesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 30,
    },
    timeChip: {
        width: '30%',
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: '#f8f9fa',
        alignItems: 'center',
        marginRight: '3%',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#eee',
    },
    timeChipSelected: {
        backgroundColor: '#FF385C',
        borderColor: '#FF385C',
    },
    timeText: {
        ...Typography.get(14),
        color: '#333',
    },
    noteContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFF0F3',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    noteText: {
        ...Typography.get(14),
        color: '#666',
        marginLeft: 12,
        flex: 1,
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    confirmButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    confirmButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
});
