import React, { useRef, useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    ScrollView,
    TouchableOpacity,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 40;

interface PromoBannerProps {
    onPress?: () => void;
}

// Vibrant promotional content with 3D illustrations (Swiggy-style)
const PROMO_SLIDES = [
    {
        id: '1',
        title: 'VERIFIED',
        subtitle: 'STAYS',
        tagline: 'Every property physically inspected',
        bgGradientStart: '#FFC107', // Yellow
        bgGradientEnd: '#FF9800',
        accentColor: '#FFF9C4',
        illustration: 'https://img.icons8.com/3d-fluency/94/checked-checkbox.png',
    },
    {
        id: '2',
        title: 'BASERA',
        subtitle: 'SCORE™',
        tagline: 'Real ratings from real visits',
        bgGradientStart: '#7C3AED', // Purple
        bgGradientEnd: '#5B21B6',
        accentColor: '#DDD6FE',
        illustration: 'https://img.icons8.com/3d-fluency/94/star.png',
    },
    {
        id: '3',
        title: '₹10,000',
        subtitle: 'GUARANTEE',
        tagline: 'Photo mismatch? We pay you!',
        bgGradientStart: '#EF4444', // Red
        bgGradientEnd: '#B91C1C',
        accentColor: '#FECACA',
        illustration: 'https://img.icons8.com/3d-fluency/94/money-bag.png',
    },
    {
        id: '4',
        title: 'EARN',
        subtitle: 'POINTS',
        tagline: 'Book & save on your next stay',
        bgGradientStart: '#1F1F1F', // Black
        bgGradientEnd: '#000000',
        accentColor: '#A3A3A3',
        illustration: 'https://img.icons8.com/3d-fluency/94/coins.png',
    },
];


export const PromoBanner: React.FC<PromoBannerProps> = ({ onPress }) => {
    const scrollViewRef = useRef<ScrollView>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    // Auto-scroll effect
    useEffect(() => {
        const timer = setInterval(() => {
            const nextIndex = (activeIndex + 1) % PROMO_SLIDES.length;
            scrollViewRef.current?.scrollTo({
                x: nextIndex * (BANNER_WIDTH + 16),
                animated: true,
            });
            setActiveIndex(nextIndex);
        }, 4000);

        return () => clearInterval(timer);
    }, [activeIndex]);

    const handleScroll = (event: any) => {
        const slideIndex = Math.round(
            event.nativeEvent.contentOffset.x / (BANNER_WIDTH + 16)
        );
        if (slideIndex !== activeIndex && slideIndex >= 0 && slideIndex < PROMO_SLIDES.length) {
            setActiveIndex(slideIndex);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView
                ref={scrollViewRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                snapToInterval={BANNER_WIDTH + 16}
                decelerationRate="fast"
                contentContainerStyle={styles.scrollContent}
            >
                {PROMO_SLIDES.map((slide, index) => (
                    <TouchableOpacity
                        key={slide.id}
                        activeOpacity={0.95}
                        onPress={onPress}
                    >
                        <View
                            style={[styles.banner, { backgroundColor: slide.bgGradientStart }]}
                        >
                            {/* Diagonal ray overlays - more vibrant */}
                            <View style={[styles.ray, styles.ray1, { backgroundColor: slide.accentColor }]} />
                            <View style={[styles.ray, styles.ray2, { backgroundColor: slide.accentColor }]} />
                            <View style={[styles.ray, styles.ray3, { backgroundColor: slide.accentColor }]} />

                            {/* Spotlight glow */}
                            <View style={[styles.spotlightGlow, { backgroundColor: slide.accentColor }]} />

                            {/* Bottom gradient overlay */}
                            <View style={[styles.bottomGradient, { backgroundColor: slide.bgGradientEnd }]} />

                            {/* Content */}
                            <View style={styles.content}>
                                <View style={styles.textContainer}>
                                    {/* Bold stacked title */}
                                    <Text style={styles.title}>{slide.title}</Text>
                                    <Text style={styles.subtitle}>{slide.subtitle}</Text>
                                    {/* Tagline below */}
                                    <Text style={styles.tagline}>{slide.tagline}</Text>
                                </View>
                                {/* 3D Illustration with glow */}
                                <View style={styles.illustrationWrapper}>
                                    <View style={[styles.illustrationGlow, { backgroundColor: slide.accentColor }]} />
                                    <Image
                                        source={{ uri: slide.illustration }}
                                        style={styles.illustration}
                                        resizeMode="contain"
                                    />
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Pagination Dots */}
            <View style={styles.pagination}>
                {PROMO_SLIDES.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            activeIndex === index && styles.dotActive,
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    scrollContent: {
        paddingHorizontal: 20,
    },
    banner: {
        width: BANNER_WIDTH,
        height: 120,
        borderRadius: 16,
        marginRight: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
        position: 'relative',
    },
    // Premium ray overlays
    ray: {
        position: 'absolute',
        opacity: 0.12,
    },
    ray1: {
        width: 200,
        height: 30,
        top: -10,
        right: -50,
        transform: [{ rotate: '-25deg' }],
    },
    ray2: {
        width: 180,
        height: 20,
        top: 30,
        right: -40,
        transform: [{ rotate: '-25deg' }],
    },
    ray3: {
        width: 150,
        height: 15,
        bottom: 10,
        right: -30,
        transform: [{ rotate: '-25deg' }],
    },
    // Spotlight glow
    spotlightGlow: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        right: 40,
        top: '50%',
        marginTop: -50,
        opacity: 0.25,
    },
    // Corner accent
    cornerAccent: {
        position: 'absolute',
        width: 40,
        height: 40,
        top: -20,
        left: -20,
        borderWidth: 8,
        borderRadius: 20,
        opacity: 0.15,
    },
    // Bottom gradient overlay
    bottomGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
        opacity: 0.5,
    },
    // Content
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        zIndex: 10,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        ...Typography.get(22, '900'),
        color: '#fff',
        lineHeight: 24,
        letterSpacing: 1,
    },
    subtitle: {
        ...Typography.get(22, '900'),
        color: '#fff',
        lineHeight: 24,
        letterSpacing: 1,
        marginBottom: 6,
    },
    tagline: {
        ...Typography.get(10, '500'),
        color: 'rgba(255,255,255,0.8)',
        letterSpacing: 0.5,
    },
    // Illustration with glow
    illustrationWrapper: {
        position: 'relative',
        width: 80,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    illustrationGlow: {
        position: 'absolute',
        width: 60,
        height: 60,
        borderRadius: 30,
        opacity: 0.3,
    },
    illustration: {
        width: 70,
        height: 70,
    },
    // Pagination
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 10,
    },
    dot: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
        backgroundColor: Colors.border,
        marginHorizontal: 3,
    },
    dotActive: {
        width: 16,
        backgroundColor: Colors.primary,
    },
});

export default PromoBanner;
