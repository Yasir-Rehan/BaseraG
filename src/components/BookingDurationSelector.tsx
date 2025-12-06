import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Typography } from '../constants/typography';

type Duration = 12 | 24 | 36 | 48;

interface BookingDurationSelectorProps {
    selectedDuration: Duration;
    onSelectDuration: (duration: Duration) => void;
}

const DURATIONS: Duration[] = [12, 24, 36, 48];

export const BookingDurationSelector: React.FC<BookingDurationSelectorProps> = ({
    selectedDuration,
    onSelectDuration,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Select Duration</Text>
            <View style={styles.optionsContainer}>
                {DURATIONS.map((duration) => (
                    <TouchableOpacity
                        key={duration}
                        style={[
                            styles.option,
                            selectedDuration === duration && styles.selectedOption,
                        ]}
                        onPress={() => onSelectDuration(duration)}
                    >
                        <Text
                            style={[
                                styles.optionText,
                                selectedDuration === duration && styles.selectedOptionText,
                            ]}
                        >
                            {duration}h
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 16,
    },
    label: {
        ...Typography.get(16, '600'),
        marginBottom: 8,
        color: '#333',
    },
    optionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    option: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    selectedOption: {
        backgroundColor: '#FF5A5F', // Airbnb-like color
        borderColor: '#FF5A5F',
    },
    optionText: {
        ...Typography.get(14),
        color: '#333',
    },
    selectedOptionText: {
        color: '#fff',
        ...Typography.get(14, 'bold'),
    },
});
