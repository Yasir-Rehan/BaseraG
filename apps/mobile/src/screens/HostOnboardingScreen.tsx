import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Alert, Animated, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Typography } from '../constants/typography';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const StepIndicator = ({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) => {
    return (
        <View style={styles.stepContainer}>
            <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${(currentStep / totalSteps) * 100}%` }]} />
            </View>
            <Text style={styles.stepText}>Step {currentStep} of {totalSteps}</Text>
        </View>
    );
};

export const HostOnboardingScreen = () => {
    const navigation = useNavigation<any>();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    // Form States
    const [personalInfo, setPersonalInfo] = useState({ name: '', phone: '', bankAccount: '', ifsc: '' });
    const [propertyInfo, setPropertyInfo] = useState({
        name: '',
        description: '',
        location: '',
        amenities: '',
        rent12: '',
        rent24: '',
        rent36: '',
        rent48: ''
    });
    const [docs, setDocs] = useState({ utility: null, id: null });

    // Payment Animation
    const successScale = useRef(new Animated.Value(0)).current;
    const [showSuccess, setShowSuccess] = useState(false);

    const handleNext = () => {
        if (step === 1) {
            // Validation (Skipped for testing as requested)
            setStep(2);
        } else if (step === 2) {
            setStep(3);
        } else if (step === 3) {
            // Proceed to Payment
            handlePayment();
        }
    };

    const handlePayment = () => {
        const rentAmount = parseFloat(propertyInfo.rent12) || 0;
        const fee = rentAmount < 20000 ? 999 : 1999;

        setIsLoading(true);

        // Simulate API/Payment process
        setTimeout(() => {
            setIsLoading(false);
            showSuccessAnimation();
        }, 2000);
    };

    const showSuccessAnimation = () => {
        setShowSuccess(true);
        Animated.spring(successScale, {
            toValue: 1,
            friction: 6,
            tension: 40,
            useNativeDriver: true,
        }).start(() => {
            setTimeout(() => {
                navigation.replace('Dashboard');
            }, 2500);
        });
    };

    const renderStep1 = () => (
        <View>
            <Text style={styles.title}>Personal Details</Text>
            <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={personalInfo.name}
                onChangeText={t => setPersonalInfo({ ...personalInfo, name: t })}
            />
            <TextInput
                style={styles.input}
                placeholder="Phone Number"
                keyboardType="phone-pad"
                value={personalInfo.phone}
                onChangeText={t => setPersonalInfo({ ...personalInfo, phone: t })}
            />
            <TextInput
                style={styles.input}
                placeholder="Bank Account Number"
                keyboardType="numeric"
                value={personalInfo.bankAccount}
                onChangeText={t => setPersonalInfo({ ...personalInfo, bankAccount: t })}
            />
            <TextInput
                style={styles.input}
                placeholder="IFSC Code"
                autoCapitalize="characters"
                value={personalInfo.ifsc}
                onChangeText={t => setPersonalInfo({ ...personalInfo, ifsc: t })}
            />
        </View>
    );

    const renderStep2 = () => (
        <View>
            <Text style={styles.title}>Property Details</Text>
            <TextInput
                style={styles.input}
                placeholder="Property Name"
                value={propertyInfo.name}
                onChangeText={t => setPropertyInfo({ ...propertyInfo, name: t })}
            />
            <TextInput
                style={[styles.input, { height: 100 }]}
                placeholder="Description"
                multiline
                textAlignVertical="top"
                value={propertyInfo.description}
                onChangeText={t => setPropertyInfo({ ...propertyInfo, description: t })}
            />
            <TextInput
                style={styles.input}
                placeholder="Location"
                value={propertyInfo.location}
                onChangeText={t => setPropertyInfo({ ...propertyInfo, location: t })}
            />
            <View style={styles.priceRow}>
                <TextInput
                    style={[styles.input, styles.priceInput]}
                    placeholder="12h Price (₹)"
                    keyboardType="numeric"
                    value={propertyInfo.rent12}
                    onChangeText={t => setPropertyInfo({ ...propertyInfo, rent12: t })}
                />
                <TextInput
                    style={[styles.input, styles.priceInput]}
                    placeholder="24h Price (₹)"
                    keyboardType="numeric"
                    value={propertyInfo.rent24}
                    onChangeText={t => setPropertyInfo({ ...propertyInfo, rent24: t })}
                />
            </View>
            <View style={styles.priceRow}>
                <TextInput
                    style={[styles.input, styles.priceInput]}
                    placeholder="36h Price (₹)"
                    keyboardType="numeric"
                    value={propertyInfo.rent36}
                    onChangeText={t => setPropertyInfo({ ...propertyInfo, rent36: t })}
                />
                <TextInput
                    style={[styles.input, styles.priceInput]}
                    placeholder="48h Price (₹)"
                    keyboardType="numeric"
                    value={propertyInfo.rent48}
                    onChangeText={t => setPropertyInfo({ ...propertyInfo, rent48: t })}
                />
            </View>
            <TouchableOpacity style={styles.uploadBox}>
                <Ionicons name="images-outline" size={32} color="#666" />
                <Text style={styles.uploadText}>Upload Property Images</Text>
            </TouchableOpacity>
        </View>
    );

    const renderStep3 = () => {
        const rentAmount = parseFloat(propertyInfo.rent12) || 0;
        const fee = rentAmount < 20000 ? 999 : 1999;

        return (
            <View>
                <Text style={styles.title}>Verification & Payment</Text>

                <Text style={styles.label}>Identity Proof (Adhaar/Passport)</Text>
                <TouchableOpacity style={styles.uploadBox}>
                    <Ionicons name="card-outline" size={24} color="#666" />
                    <Text style={styles.uploadText}>Upload Identity Document</Text>
                </TouchableOpacity>

                <Text style={styles.label}>Property Proof (Utility Bill/Tax Receipt)</Text>
                <TouchableOpacity style={styles.uploadBox}>
                    <Ionicons name="document-text-outline" size={24} color="#666" />
                    <Text style={styles.uploadText}>Upload Ownership Proof</Text>
                </TouchableOpacity>

                <View style={[styles.feeCard, styles.feeCardBlack]}>
                    <Text style={styles.feeTitle}>Monthly Host Fee</Text>
                    <Text style={[styles.feeAmount, { color: '#fff' }]}>₹{fee}/mo</Text>
                    <Text style={[styles.feeSub, { color: '#ccc' }]}>Recurring fee for listing maintenance & support.</Text>
                </View>
            </View>
        );
    };

    if (showSuccess) {
        return (
            <View style={styles.successContainer}>
                <Animated.View style={[styles.successBox, { transform: [{ scale: successScale }] }]}>
                    <Ionicons name="checkmark-circle" size={80} color="#4CAF50" />
                    <Text style={styles.successTitle}>Details Submitted!</Text>
                    <Text style={styles.successText}>We have received your details for verification.</Text>
                </Animated.View>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Become a Host</Text>
                <View style={{ width: 24 }} />
            </View>

            <StepIndicator currentStep={step} totalSteps={3} />

            <ScrollView contentContainerStyle={styles.content}>
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3()}
            </ScrollView>

            <View style={styles.footer}>
                {step > 1 && (
                    <TouchableOpacity style={styles.backButton} onPress={() => setStep(step - 1)}>
                        <Text style={styles.backButtonText}>Back</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity
                    style={[styles.nextButton, step === 1 && { flex: 1 }]}
                    onPress={handleNext}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <Text style={styles.nextButtonText}>Processing...</Text>
                    ) : (
                        <Text style={styles.nextButtonText}>
                            {step === 3 ? `Pay & Submit` : 'Next'}
                        </Text>
                    )}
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
    successContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.95)',
    },
    successBox: {
        alignItems: 'center',
        padding: 30, // Reduced padding
        backgroundColor: '#fff',
        borderRadius: 24,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        width: width * 0.8, // Limit width
        maxWidth: 340,
    },
    successTitle: {
        ...Typography.get(24, 'bold'),
        color: '#333',
        marginTop: 20,
    },
    successText: {
        ...Typography.get(16),
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    headerTitle: {
        ...Typography.get(18, '600'),
    },
    stepContainer: {
        padding: 20,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: '#f0f0f0',
        borderRadius: 3,
        marginBottom: 8,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#FF385C',
        borderRadius: 3,
    },
    stepText: {
        ...Typography.get(12, '600'),
        color: '#666',
    },
    content: {
        padding: 20,
    },
    title: {
        ...Typography.get(24, 'bold'),
        marginBottom: 24,
        color: '#333',
    },
    input: {
        backgroundColor: '#f8f9fa',
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#eee',
        fontSize: 16,
    },
    priceRow: {
        flexDirection: 'row',
        gap: 12,
    },
    priceInput: {
        flex: 1,
    },
    uploadBox: {
        height: 120,
        backgroundColor: '#f8f9fa',
        borderWidth: 1,
        borderColor: '#ddd',
        borderStyle: 'dashed',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    uploadText: {
        ...Typography.get(14),
        color: '#666',
        marginTop: 8,
    },
    label: {
        ...Typography.get(14, '600'),
        marginBottom: 8,
        color: '#333',
    },
    feeCard: {
        backgroundColor: '#FFF0F3',
        padding: 20,
        borderRadius: 16,
        marginTop: 10,
        marginBottom: 30,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFD1DC',
    },
    feeCardBlack: {
        backgroundColor: '#000',
        borderColor: '#333',
    },
    feeTitle: {
        ...Typography.get(14, '600'),
        color: '#fff',
    },
    feeAmount: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FF385C',
        marginVertical: 8,
    },
    feeSub: {
        ...Typography.get(12),
        color: '#666',
        textAlign: 'center',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        flexDirection: 'row',
        gap: 16,
    },
    backButton: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
    },
    backButtonText: {
        ...Typography.get(16, '600'),
        color: '#333',
    },
    nextButton: {
        flex: 1,
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    nextButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
});
