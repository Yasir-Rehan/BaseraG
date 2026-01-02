import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';
import { useViewMode } from '../context/ViewModeContext';

export const ViewModeToggle: React.FC = () => {
    const { isHostView, toggleViewMode } = useViewMode();
    const animatedValue = React.useRef(new Animated.Value(isHostView ? 1 : 0)).current;

    React.useEffect(() => {
        Animated.spring(animatedValue, {
            toValue: isHostView ? 1 : 0,
            useNativeDriver: true,
            tension: 100,
            friction: 10,
        }).start();
    }, [isHostView]);

    const translateX = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 80],
    });

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.toggleContainer}
                onPress={toggleViewMode}
                activeOpacity={0.9}
            >
                {/* Sliding indicator */}
                <Animated.View
                    style={[
                        styles.slider,
                        { transform: [{ translateX }] },
                    ]}
                />

                {/* Guest option */}
                <View style={styles.option}>
                    <Ionicons
                        name="person-outline"
                        size={16}
                        color={!isHostView ? '#fff' : Colors.textSecondary}
                    />
                    <Text style={[styles.optionText, !isHostView && styles.optionTextActive]}>
                        Guest
                    </Text>
                </View>

                {/* Host option */}
                <View style={styles.option}>
                    <Ionicons
                        name="home-outline"
                        size={16}
                        color={isHostView ? '#fff' : Colors.textSecondary}
                    />
                    <Text style={[styles.optionText, isHostView && styles.optionTextActive]}>
                        Host
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#F5F5F5',
        borderRadius: 25,
        padding: 4,
        position: 'relative',
    },
    slider: {
        position: 'absolute',
        width: 80,
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 21,
        top: 4,
        left: 4,
    },
    option: {
        width: 80,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        gap: 6,
        zIndex: 1,
    },
    optionText: {
        ...Typography.get(12, '500'),
        color: Colors.textSecondary,
    },
    optionTextActive: {
        color: '#fff',
        fontWeight: '600',
    },
});

export default ViewModeToggle;
