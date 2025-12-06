import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';

interface CategoryPillProps {
    label: string;
    iconName?: keyof typeof Ionicons.glyphMap;
    isSelected?: boolean;
    onPress: () => void;
}

export const CategoryPill: React.FC<CategoryPillProps> = ({ label, iconName, isSelected, onPress }) => {
    return (
        <TouchableOpacity
            style={[styles.container, isSelected && styles.selectedContainer]}
            onPress={onPress}
        >
            {iconName && (
                <Ionicons
                    name={iconName}
                    size={20}
                    color={isSelected ? '#fff' : '#333'}
                    style={styles.icon}
                />
            )}
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{label}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#eee',
    },
    selectedContainer: {
        backgroundColor: '#FF385C',
        borderColor: '#FF385C',
    },
    icon: {
        marginRight: 8,
    },
    label: {
        ...Typography.get(14, '600'),
        color: '#333',
    },
    selectedLabel: {
        color: '#fff',
    },
});