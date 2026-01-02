import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';

interface QuickCategoryPillProps {
    icon: string;
    label: string;
    isSelected: boolean;
    onPress: () => void;
    accentColor?: string;
}

export const QuickCategoryPill: React.FC<QuickCategoryPillProps> = ({
    icon,
    label,
    isSelected,
    onPress,
    accentColor = Colors.primary,
}) => {
    return (
        <TouchableOpacity
            style={[
                styles.container,
                isSelected && { backgroundColor: accentColor, borderColor: accentColor },
            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={[
                styles.iconContainer,
                isSelected && { backgroundColor: 'rgba(255,255,255,0.25)' },
            ]}>
                <Ionicons
                    name={icon as any}
                    size={18}
                    color={isSelected ? '#fff' : Colors.textSecondary}
                />
            </View>
            <Text style={[
                styles.label,
                isSelected && styles.labelSelected,
            ]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        borderRadius: 24,
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginRight: 10,
        borderWidth: 1.5,
        borderColor: Colors.border,
        elevation: 1,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    iconContainer: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: Colors.surfaceElevated,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    label: {
        ...Typography.get(13, '600'),
        color: Colors.text,
    },
    labelSelected: {
        color: '#fff',
    },
});

export default QuickCategoryPill;
