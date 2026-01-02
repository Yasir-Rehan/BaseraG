import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 56) / 2; // 2 columns with padding

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface ExploreCardProps {
    icon: string;
    title: string;
    subtitle: string;
    bgColor: string;
    onPress: () => void;
}

const ExploreCard: React.FC<ExploreCardProps> = ({ icon, title, subtitle, bgColor, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
        <View
            style={[styles.cardGradient, { backgroundColor: bgColor }]}
        >
            <View style={styles.iconBg}>
                <Ionicons name={icon as any} size={22} color="#fff" />
            </View>
        </View>
        <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.cardSubtitle}>{subtitle}</Text>
        </View>
    </TouchableOpacity>
);

export const ExploreSection: React.FC = () => {
    const navigation = useNavigation<NavigationProp>();

    const exploreItems = [
        {
            icon: 'shield-checkmark',
            title: 'Verified',
            subtitle: '9+ BaseraScore',
            bgColor: '#16A34A',
            onPress: () => { },
        },
        {
            icon: 'diamond',
            title: 'Premium',
            subtitle: 'Luxury stays',
            bgColor: '#7C3AED',
            onPress: () => { },
        },
        {
            icon: 'location',
            title: 'Near You',
            subtitle: 'Under 30km',
            bgColor: '#0891B2',
            onPress: () => navigation.navigate('Main'),
        },
        {
            icon: 'star',
            title: 'Top Rated',
            subtitle: 'Guest favorites',
            bgColor: '#CA8A04',
            onPress: () => { },
        },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>EXPLORE MORE</Text>
            <View style={styles.grid}>
                {exploreItems.map((item, index) => (
                    <ExploreCard key={index} {...item} />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    sectionTitle: {
        ...Typography.get(12, '700'),
        color: Colors.textSecondary,
        letterSpacing: 1,
        marginBottom: 16,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: CARD_WIDTH,
        backgroundColor: Colors.surface,
        borderRadius: 14,
        marginBottom: 16,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        borderWidth: 1,
        borderColor: Colors.borderLight,
    },
    cardGradient: {
        height: 60,
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingLeft: 14,
    },
    iconBg: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardContent: {
        padding: 12,
    },
    cardTitle: {
        ...Typography.get(15, '600'),
        color: Colors.text,
        marginBottom: 2,
    },
    cardSubtitle: {
        ...Typography.get(12, '400'),
        color: Colors.textSecondary,
    },
});

export default ExploreSection;
