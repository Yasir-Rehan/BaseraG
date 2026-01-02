import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TextInput,
    TouchableOpacity,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { Colors } from '../constants/colors';
import { RootStackParamList } from '../navigation/AppNavigator';

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const { width, height } = Dimensions.get('window');
const IMAGE_HEIGHT = height * 0.30; // 30% height

export const LoginScreen = () => {
    const navigation = useNavigation<LoginScreenNavigationProp>();
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleContinue = () => {
        // For now, just navigate to Main (skip auth)
        navigation.reset({
            index: 0,
            routes: [{ name: 'Main' }],
        });
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <StatusBar style="light" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                {/* Top 20% - Hero Image */}
                <View style={styles.imageContainer}>
                    <Image
                        source={require('../../assets/login.png')}
                        style={styles.heroImage}
                        resizeMode="cover"
                    />
                    {/* Curved overlay at bottom */}
                    <View style={styles.curvedOverlay} />
                </View>

                {/* Bottom 70% - Login Form */}
                <ScrollView
                    style={styles.formContainer}
                    contentContainerStyle={styles.formContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Main Headline */}
                    <Text style={styles.headline}>
                        Book with{' '}
                        <Text style={styles.headlineAccent}>confidence,</Text>
                        {'\n'}not with crossed fingers.
                    </Text>

                    {/* Subtitle */}
                    <Text style={styles.subtitle}>
                        Every property physically verified. Every photo authentic.
                    </Text>

                    {/* Login Section */}
                    <Text style={styles.loginLabel}>Log in or sign up</Text>

                    {/* Phone Input */}
                    <View style={styles.phoneInputContainer}>
                        <View style={styles.countryCode}>
                            <Text style={styles.flagEmoji}>🇮🇳</Text>
                            <Text style={styles.countryCodeText}>+91</Text>
                            <Ionicons name="chevron-down" size={14} color={Colors.textSecondary} />
                        </View>
                        <TextInput
                            style={styles.phoneInput}
                            placeholder="Enter Phone Number"
                            placeholderTextColor={Colors.textMuted}
                            keyboardType="phone-pad"
                            value={phoneNumber}
                            onChangeText={setPhoneNumber}
                            maxLength={10}
                        />
                    </View>

                    {/* Continue Button */}
                    <TouchableOpacity
                        style={[
                            styles.continueButton,
                            phoneNumber.length < 10 && styles.continueButtonDisabled
                        ]}
                        onPress={handleContinue}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.continueButtonText}>Continue</Text>
                    </TouchableOpacity>

                    {/* Divider */}
                    <View style={styles.dividerContainer}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>or</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Social Login */}
                    <View style={styles.socialContainer}>
                        <TouchableOpacity style={styles.socialButton}>
                            <Image
                                source={{ uri: 'https://www.google.com/favicon.ico' }}
                                style={styles.socialIcon}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialButton}>
                            <Ionicons name="mail-outline" size={22} color={Colors.primary} />
                        </TouchableOpacity>
                    </View>

                    {/* Footer */}
                    <Text style={styles.footer}>
                        By continuing, you agree to our{' '}
                        <Text style={styles.footerLink}>Terms of Service</Text>
                        {' & '}
                        <Text style={styles.footerLink}>Privacy Policy</Text>
                    </Text>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.surface,
    },
    keyboardView: {
        flex: 1,
    },
    // Image Section (Top 30%)
    imageContainer: {
        height: IMAGE_HEIGHT,
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
    },
    heroImage: {
        width: '100%',
        height: height * 0.6,
        position: 'absolute',
        top: -height * 0.25 - 20, // Push image more upward + 20px total adjustment
    },
    curvedOverlay: {
        position: 'absolute',
        bottom: -1,
        left: 0,
        right: 0,
        height: 20,
        backgroundColor: Colors.surface,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    // Form Section (Bottom 80%)
    formContainer: {
        flex: 1,
        backgroundColor: Colors.surface,
    },
    formContent: {
        paddingHorizontal: 24,
        paddingTop: 8,
        paddingBottom: 32,
    },
    // Trust Badge
    trustBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: Colors.trustLight,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 16,
    },
    trustBadgeText: {
        ...Typography.get(12, '600'),
        color: Colors.verified,
        marginLeft: 6,
    },
    // Headlines
    headline: {
        ...Typography.get(18, '700'),
        color: Colors.text,
        lineHeight: 26,
        marginBottom: 8,
    },
    headlineAccent: {
        color: Colors.primary,
    },
    subtitle: {
        ...Typography.get(12, '400'),
        color: Colors.textSecondary,
        lineHeight: 18,
        marginBottom: 28,
    },
    // Login Section
    loginLabel: {
        ...Typography.get(12, '600'),
        color: Colors.text,
        marginBottom: 10,
    },
    phoneInputContainer: {
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 10,
        overflow: 'hidden',
        marginBottom: 12,
    },
    countryCode: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 16,
        backgroundColor: Colors.surfaceElevated,
        borderRightWidth: 1,
        borderRightColor: Colors.border,
    },
    flagEmoji: {
        fontSize: 18,
        marginRight: 6,
    },
    countryCodeText: {
        ...Typography.get(15, '500'),
        color: Colors.text,
        marginRight: 4,
    },
    phoneInput: {
        flex: 1,
        paddingHorizontal: 14,
        paddingVertical: 12,
        ...Typography.get(14, '400'),
        color: Colors.text,
    },
    // Continue Button - Red like View Details/Book Now buttons
    continueButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    continueButtonDisabled: {
        opacity: 0.7,
    },
    continueButtonText: {
        ...Typography.get(14, '600'),
        color: Colors.textOnPrimary,
    },
    // Divider
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 18,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.border,
    },
    dividerText: {
        ...Typography.get(12, '400'),
        color: Colors.textMuted,
        marginHorizontal: 14,
    },
    // Social Login
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        marginBottom: 20,
    },
    socialButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.surface,
    },
    socialIcon: {
        width: 20,
        height: 20,
    },
    // Trust Promise
    promiseContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: 16,
        marginBottom: 24,
    },
    promiseItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    promiseText: {
        ...Typography.get(13, '500'),
        color: Colors.textSecondary,
        marginLeft: 6,
    },
    // Footer
    footer: {
        ...Typography.get(12, '400'),
        color: Colors.textMuted,
        textAlign: 'center',
        lineHeight: 18,
    },
    footerLink: {
        color: Colors.primary,
        ...Typography.get(12, '500'),
    },
});

export default LoginScreen;
