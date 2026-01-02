import React, { useState, useMemo, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Linking, ScrollView, Animated, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Farmhouse } from '../types/farmhouse';
import { Typography } from '../constants/typography';
import { CustomDropdown } from './CustomDropdown';
import { DateSelector } from './DateSelector';

interface BookingModalProps {
    visible: boolean;
    onClose: () => void;
    farmhouse: Farmhouse;
    initialDuration?: number;
    mode?: 'guest' | 'host';
    onBlockDate?: (date: Date, time: string, duration: number) => void;
    onSubmitEnquiry?: (enquiry: EnquiryData) => void;
    initialDate?: Date;
}

export interface EnquiryData {
    propertyId: string;
    propertyName: string;
    checkInDate: Date;
    checkInTime: string;
    duration: number;
    numberOfGuests: number;
    estimatedAmount: number;
}

const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    return `${hour}:00`;
});

const DURATION_OPTIONS = ["12 Hours", "24 Hours", "36 Hours", "48 Hours"];
const GUEST_OPTIONS = Array.from({ length: 20 }, (_, i) => `${i + 1} Guest${i > 0 ? 's' : ''}`);

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const BookingModal: React.FC<BookingModalProps> = ({
    visible,
    onClose,
    farmhouse,
    initialDuration = 12,
    mode = 'guest',
    onBlockDate,
    onSubmitEnquiry,
    initialDate = new Date()
}) => {
    const [step, setStep] = useState<'config' | 'summary'>('config');
    const [selectedDate, setSelectedDate] = useState(initialDate);
    const [selectedTime, setSelectedTime] = useState("12:00");
    const [durationString, setDurationString] = useState(`${initialDuration} Hours`);
    const [numberOfGuests, setNumberOfGuests] = useState(2);

    // Animations
    const backdropOpacity = useRef(new Animated.Value(0)).current;
    const cardTranslateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

    useEffect(() => {
        if (visible) {
            setStep('config');
            setSelectedDate(initialDate);
            setDurationString(`${initialDuration} Hours`);
            setNumberOfGuests(2);
            Animated.parallel([
                Animated.timing(backdropOpacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.spring(cardTranslateY, {
                    toValue: 0,
                    useNativeDriver: true,
                    damping: 20,
                    stiffness: 90,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(backdropOpacity, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(cardTranslateY, {
                    toValue: SCREEN_HEIGHT,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    const handleClose = () => {
        Animated.parallel([
            Animated.timing(backdropOpacity, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.timing(cardTranslateY, {
                toValue: SCREEN_HEIGHT,
                duration: 250,
                useNativeDriver: true,
            }),
        ]).start(() => onClose());
    };

    const duration = useMemo(() => parseInt(durationString.split(' ')[0]), [durationString]);

    // Calculate Checkout
    const checkOutDate = useMemo(() => {
        if (!selectedTime) return new Date();
        const d = new Date(selectedDate);
        const [hours, minutes] = selectedTime.split(':').map(Number);
        d.setHours(hours, minutes, 0, 0);
        return new Date(d.getTime() + duration * 60 * 60 * 1000);
    }, [selectedDate, selectedTime, duration]);

    // Pricing (for display only - no payment in guest mode now)
    const baseRate = farmhouse.basePrice / 12;
    const stayCost = baseRate * duration;
    const totalAmount = stayCost;

    const handleAction = () => {
        if (mode === 'guest') {
            // Submit enquiry instead of payment
            const enquiryData: EnquiryData = {
                propertyId: farmhouse.id,
                propertyName: farmhouse.name,
                checkInDate: selectedDate,
                checkInTime: selectedTime,
                duration: duration,
                numberOfGuests: numberOfGuests,
                estimatedAmount: totalAmount,
            };

            if (onSubmitEnquiry) {
                onSubmitEnquiry(enquiryData);
            }

            Alert.alert(
                "Enquiry Submitted!",
                "Your enquiry has been sent to the host. You'll be notified once they respond.",
                [{ text: "OK", onPress: handleClose }]
            );
        } else {
            if (onBlockDate) {
                onBlockDate(selectedDate, selectedTime, duration);
                handleClose();
            }
        }
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    };

    const renderConfigStep = useMemo(() => {
        return (
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Date Selector */}
                <DateSelector selectedDate={selectedDate} onSelectDate={setSelectedDate} />

                {/* Time Selection */}
                <Text style={styles.sectionLabel}>Check-in Time</Text>
                <View style={styles.timeContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.timeScrollContent}
                        removeClippedSubviews={true}
                    >
                        {TIME_OPTIONS.map((time) => (
                            <TouchableOpacity
                                key={time}
                                style={[
                                    styles.timeChip,
                                    selectedTime === time && styles.timeChipActive
                                ]}
                                onPress={() => setSelectedTime(time)}
                                activeOpacity={0.7}
                            >
                                <Text style={[
                                    styles.timeChipText,
                                    selectedTime === time && styles.timeChipTextActive
                                ]}>
                                    {time}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Duration Selection */}
                <Text style={styles.sectionLabel}>Duration</Text>
                <View style={styles.durationContainer}>
                    {DURATION_OPTIONS.map((option) => (
                        <TouchableOpacity
                            key={option}
                            style={[
                                styles.durationPill,
                                durationString === option && styles.durationPillActive
                            ]}
                            onPress={() => setDurationString(option)}
                            activeOpacity={0.7}
                        >
                            <Text style={[
                                styles.durationPillText,
                                durationString === option && styles.durationPillTextActive
                            ]}>
                                {option}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Number of Guests - Dropdown with property limit */}
                {mode === 'guest' && (
                    <>
                        <Text style={styles.sectionLabel}>Number of Guests (Max: {farmhouse.maxGuests || 20})</Text>
                        <CustomDropdown
                            options={Array.from({ length: farmhouse.maxGuests || 20 }, (_, i) => `${i + 1} Guest${i > 0 ? 's' : ''}`)}
                            value={`${numberOfGuests} Guest${numberOfGuests > 1 ? 's' : ''}`}
                            onSelect={(val) => setNumberOfGuests(parseInt(val.split(' ')[0]))}
                            placeholder="Select guests"
                        />
                    </>
                )}

                <View style={styles.previewContainer}>
                    <View style={styles.previewItem}>
                        <Text style={styles.previewLabel}>Check In</Text>
                        <Text style={styles.previewValue}>{formatDate(selectedDate)}</Text>
                        <Text style={styles.previewSub}>{selectedTime}</Text>
                    </View>
                    <Ionicons name="arrow-forward" size={20} color="#ccc" />
                    <View style={styles.previewItem}>
                        <Text style={styles.previewLabel}>Check Out</Text>
                        <Text style={styles.previewValue}>{formatDate(checkOutDate)}</Text>
                        <Text style={styles.previewSub}>{formatTime(checkOutDate)}</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.primaryButton} onPress={() => setStep('summary')}>
                    <Text style={styles.primaryButtonText}>
                        {mode === 'host' ? 'Review Block' : 'Review Enquiry'}
                    </Text>
                </TouchableOpacity>

                <View style={{ height: 20 }} />
            </ScrollView>
        );
    }, [selectedDate, selectedTime, durationString, numberOfGuests, mode, checkOutDate]);

    const renderSummaryStep = useMemo(() => (
        <>
            <View style={styles.invoiceHeader}>
                <Text style={styles.invoiceTitle}>{mode === 'host' ? 'Block Details' : 'Enquiry Summary'}</Text>
                <View style={styles.invoiceDate}>
                    <Text style={styles.invoiceDateText}>{formatDate(new Date())}</Text>
                </View>
            </View>

            <View style={styles.billContainer}>
                <View style={styles.billRow}>
                    <Text style={styles.billLabel}>Property</Text>
                    <Text style={styles.billValue}>{farmhouse.name}</Text>
                </View>
                <View style={styles.billRow}>
                    <Text style={styles.billLabel}>Check-in Date</Text>
                    <Text style={styles.billValue}>{formatDate(selectedDate)}</Text>
                </View>
                <View style={styles.billRow}>
                    <Text style={styles.billLabel}>Check-in Time</Text>
                    <Text style={styles.billValue}>{selectedTime}</Text>
                </View>
                <View style={styles.billRow}>
                    <Text style={styles.billLabel}>Duration</Text>
                    <Text style={styles.billValue}>{durationString}</Text>
                </View>
                {mode === 'guest' && (
                    <View style={styles.billRow}>
                        <Text style={styles.billLabel}>Guests</Text>
                        <Text style={styles.billValue}>{numberOfGuests} Guest{numberOfGuests > 1 ? 's' : ''}</Text>
                    </View>
                )}
                <View style={styles.divider} />
                {mode === 'guest' ? (
                    <>
                        <View style={[styles.billRow, styles.totalRow]}>
                            <Text style={styles.totalLabel}>Estimated Total</Text>
                            <Text style={styles.totalValue}>₹{totalAmount.toFixed(0)}</Text>
                        </View>
                        <Text style={styles.noteText}>
                            * Final price will be confirmed by the host
                        </Text>
                    </>
                ) : (
                    <View style={styles.billRow}>
                        <Text style={styles.billLabel}>Action</Text>
                        <Text style={[styles.billValue, { color: '#FF385C' }]}>Block Dates</Text>
                    </View>
                )}
            </View>

            {mode === 'guest' && (
                <View style={styles.infoBanner}>
                    <Ionicons name="information-circle-outline" size={20} color="#666" />
                    <Text style={styles.infoText}>
                        Your enquiry will be sent to the host. Payment will be required only after host approval.
                    </Text>
                </View>
            )}

            <TouchableOpacity style={styles.payButton} onPress={handleAction}>
                <Text style={styles.payButtonText}>
                    {mode === 'guest' ? 'Submit Enquiry' : 'Confirm Block'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.backLink} onPress={() => setStep('config')}>
                <Text style={styles.backLinkText}>Edit Details</Text>
            </TouchableOpacity>
        </>
    ), [mode, durationString, selectedDate, selectedTime, numberOfGuests, totalAmount, farmhouse.name]);

    if (!visible) return null;

    return (
        <Modal
            visible={visible}
            transparent={true}
            onRequestClose={handleClose}
        >
            <View style={styles.overlay}>
                <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]}>
                    <TouchableOpacity style={{ flex: 1 }} onPress={handleClose} />
                </Animated.View>

                <Animated.View style={[styles.card, { transform: [{ translateY: cardTranslateY }] }]}>
                    <View style={styles.header}>
                        <Text style={styles.title}>
                            {step === 'config' ? (mode === 'host' ? 'Block Dates' : 'Submit Enquiry') : (mode === 'host' ? 'Confirm' : 'Review')}
                        </Text>
                        <TouchableOpacity onPress={handleClose}>
                            <Ionicons name="close" size={24} color="#666" />
                        </TouchableOpacity>
                    </View>

                    {step === 'config' ? renderConfigStep : renderSummaryStep}
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    card: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        minHeight: 550,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
    row: {
        flexDirection: 'row',
        marginBottom: 8,
        zIndex: 2000,
    },
    previewContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        padding: 16,
        borderRadius: 16,
        marginBottom: 32,
        zIndex: 0,
    },
    previewItem: {
        alignItems: 'center',
    },
    previewLabel: {
        ...Typography.get(12),
        color: '#999',
        marginBottom: 4,
    },
    previewValue: {
        ...Typography.get(16, 'bold'),
        color: '#333',
    },
    previewSub: {
        ...Typography.get(12),
        color: '#666',
    },
    primaryButton: {
        backgroundColor: '#333',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    primaryButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
    // Invoice/Summary Styles
    invoiceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    invoiceTitle: {
        ...Typography.get(18, 'bold'),
        color: '#333',
    },
    invoiceDate: {
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    invoiceDateText: {
        ...Typography.get(12),
        color: '#666',
    },
    billContainer: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#f0f0f0',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
    },
    billRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 14,
        alignItems: 'center',
    },
    billLabel: {
        ...Typography.get(14),
        color: '#888',
    },
    billValue: {
        ...Typography.get(14, '600'),
        color: '#1a1a1a',
    },
    divider: {
        height: 1,
        backgroundColor: '#f0f0f0',
        marginVertical: 14,
    },
    // Selector Styles
    sectionLabel: {
        ...Typography.get(14, '600'),
        color: '#333',
        marginBottom: 12,
        marginTop: 20,
    },
    timeContainer: {
        marginBottom: 0,
    },
    timeScrollContent: {
        paddingRight: 16,
    },
    timeChip: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: '#F8F9FA',
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#eee',
    },
    timeChipActive: {
        backgroundColor: '#333',
        borderColor: '#333',
    },
    timeChipText: {
        ...Typography.get(14, '500'),
        color: '#666',
    },
    timeChipTextActive: {
        color: '#fff',
    },
    durationContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    durationPill: {
        flex: 1,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: '#F8F9FA',
        borderWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
    },
    durationPillActive: {
        backgroundColor: '#FFF0F3',
        borderColor: '#FF385C',
    },
    durationPillText: {
        ...Typography.get(14, '500'),
        color: '#666',
    },
    durationPillTextActive: {
        color: '#FF385C',
    },
    // Guest selector styles
    guestsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        gap: 16,
    },
    guestButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#F8F9FA',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eee',
    },
    guestCountBox: {
        alignItems: 'center',
        minWidth: 80,
    },
    guestCountText: {
        ...Typography.get(24, 'bold'),
        color: '#333',
    },
    guestCountLabel: {
        ...Typography.get(12),
        color: '#666',
    },
    totalRow: {
        marginTop: 4,
        marginBottom: 0,
    },
    totalLabel: {
        ...Typography.get(16, 'bold'),
        color: '#333',
    },
    totalValue: {
        ...Typography.get(16, 'bold'),
        color: '#333',
    },
    noteText: {
        ...Typography.get(12),
        color: '#999',
        fontStyle: 'italic',
        marginTop: 8,
    },
    infoBanner: {
        flexDirection: 'row',
        backgroundColor: '#F8F9FA',
        padding: 14,
        borderRadius: 12,
        marginBottom: 20,
        alignItems: 'flex-start',
        gap: 10,
    },
    infoText: {
        ...Typography.get(13),
        color: '#666',
        flex: 1,
        lineHeight: 18,
    },
    payButton: {
        backgroundColor: '#FF385C',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 12,
    },
    payButtonText: {
        ...Typography.get(16, 'bold'),
        color: '#fff',
    },
    backLink: {
        alignItems: 'center',
        padding: 8,
    },
    backLinkText: {
        ...Typography.get(14, '500'),
        color: '#666',
    },
});
