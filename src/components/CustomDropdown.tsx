import React, { useState, useRef, useCallback, memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';

interface CustomDropdownProps {
    label?: string;
    options: string[];
    value: string;
    onSelect: (value: string) => void;
    placeholder?: string;
    zIndex?: number;
}

const CustomDropdownComponent: React.FC<CustomDropdownProps> = ({
    label,
    options,
    value,
    onSelect,
    placeholder = "Select...",
    zIndex = 1000
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const animatedHeight = useRef(new Animated.Value(0)).current;
    const animatedRotation = useRef(new Animated.Value(0)).current;

    const toggleDropdown = useCallback(() => {
        if (isOpen) {
            Animated.parallel([
                Animated.spring(animatedHeight, {
                    toValue: 0,
                    useNativeDriver: false,
                    tension: 100,
                    friction: 12,
                }),
                Animated.spring(animatedRotation, {
                    toValue: 0,
                    useNativeDriver: true,
                    tension: 100,
                    friction: 12,
                }),
            ]).start(() => setIsOpen(false));
        } else {
            setIsOpen(true);
            Animated.parallel([
                Animated.spring(animatedHeight, {
                    toValue: Math.min(options.length * 44 + 10, 300),
                    useNativeDriver: false,
                    tension: 100,
                    friction: 12,
                }),
                Animated.spring(animatedRotation, {
                    toValue: 1,
                    useNativeDriver: true,
                    tension: 100,
                    friction: 12,
                }),
            ]).start();
        }
    }, [isOpen, options.length, animatedHeight, animatedRotation]);

    const handleSelect = useCallback((option: string) => {
        onSelect(option);
        Animated.parallel([
            Animated.spring(animatedHeight, {
                toValue: 0,
                useNativeDriver: false,
                tension: 100,
                friction: 12,
            }),
            Animated.spring(animatedRotation, {
                toValue: 0,
                useNativeDriver: true,
                tension: 100,
                friction: 12,
            }),
        ]).start(() => setIsOpen(false));
    }, [onSelect, animatedHeight, animatedRotation]);

    const rotateInterpolate = animatedRotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    return (
        <View style={[styles.container, { zIndex }]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TouchableOpacity
                style={[styles.trigger, isOpen && styles.triggerOpen]}
                onPress={toggleDropdown}
                activeOpacity={0.8}
            >
                <Text style={[styles.value, !value && styles.placeholder]}>
                    {value || placeholder}
                </Text>
                <Animated.View style={{ transform: [{ rotate: rotateInterpolate }] }}>
                    <Ionicons name="chevron-down" size={20} color="#666" />
                </Animated.View>
            </TouchableOpacity>

            {/* Dropdown Menu */}
            <Animated.View style={[styles.dropdown, { height: animatedHeight, opacity: isOpen ? 1 : 0 }]}>
                <ScrollView
                    nestedScrollEnabled={true}
                    showsVerticalScrollIndicator={true}
                    style={{ flex: 1 }}
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {options.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[styles.option, value === option && styles.optionSelected]}
                            onPress={() => handleSelect(option)}
                            activeOpacity={0.7}
                        >
                            <Text style={[styles.optionText, value === option && styles.optionTextSelected]}>
                                {option}
                            </Text>
                            {value === option && (
                                <Ionicons name="checkmark" size={16} color="#FF385C" />
                            )}
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </Animated.View>
        </View>
    );
};

export const CustomDropdown = memo(CustomDropdownComponent);

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        ...Typography.get(14, '500'),
        color: '#666',
        marginBottom: 8,
    },
    trigger: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    triggerOpen: {
        borderColor: '#FF385C',
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
    },
    value: {
        ...Typography.get(14, '500'),
        color: '#333',
    },
    placeholder: {
        color: '#999',
    },
    dropdown: {
        position: 'absolute',
        top: '100%', // Below the trigger
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderTopWidth: 0,
        borderColor: '#eee',
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        marginTop: -1, // Overlap border
    },
    scrollContent: {
        paddingVertical: 5,
    },
    option: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    optionSelected: {
        backgroundColor: '#FFF0F3',
    },
    optionText: {
        ...Typography.get(14),
        color: '#333',
    },
    optionTextSelected: {
        ...Typography.get(14, '600'),
        color: '#FF385C',
    },
});
