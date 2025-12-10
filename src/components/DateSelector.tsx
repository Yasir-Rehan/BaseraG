import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Typography } from '../constants/typography';

interface DateSelectorProps {
    selectedDate: Date;
    onSelectDate: (date: Date) => void;
}

export const DateSelector: React.FC<DateSelectorProps> = ({ selectedDate, onSelectDate }) => {
    // Generate next 30 days
    const dates = useMemo(() => {
        const days = [];
        const today = new Date();
        for (let i = 0; i < 30; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            days.push(date);
        }
        return days;
    }, []);

    const isSameDay = (d1: Date, d2: Date) => {
        return d1.getDate() === d2.getDate() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getFullYear() === d2.getFullYear();
    };

    const getDayLabel = (date: Date, index: number) => {
        if (index === 0) return 'Today';
        if (index === 1) return 'Tmrw';
        return date.toLocaleDateString('en-US', { weekday: 'short' });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Select Date</Text>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {dates.map((date, index) => {
                    const isSelected = isSameDay(date, selectedDate);
                    return (
                        <TouchableOpacity
                            key={index}
                            style={[styles.datePill, isSelected && styles.datePillSelected]}
                            onPress={() => onSelectDate(date)}
                        >
                            <Text style={[styles.dayText, isSelected && styles.textSelected]}>
                                {getDayLabel(date, index)}
                            </Text>
                            <Text style={[styles.dateText, isSelected && styles.textSelected]}>
                                {date.getDate()}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        ...Typography.get(14, '500'),
        color: '#666',
        marginBottom: 12,
    },
    scrollContent: {
        paddingRight: 20,
    },
    datePill: {
        width: 60,
        height: 70,
        borderRadius: 12,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    datePillSelected: {
        backgroundColor: '#333',
        borderColor: '#333',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    dayText: {
        ...Typography.get(12),
        color: '#999',
        marginBottom: 4,
    },
    dateText: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    textSelected: {
        color: '#fff',
    },
});
