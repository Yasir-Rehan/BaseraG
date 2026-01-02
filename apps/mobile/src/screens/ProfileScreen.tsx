import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../constants/typography';
import { ViewModeToggle } from '../components/ViewModeToggle';
import { useViewMode } from '../context/ViewModeContext';

export const ProfileScreen = () => {
    const navigation = useNavigation<any>();
    const { isHostView } = useViewMode();

    const menuItems = [
        { icon: 'stats-chart-outline', label: 'Host Dashboard', screen: 'Dashboard' },
        { icon: 'person-outline', label: 'Edit Profile', screen: 'EditProfile' },
        { icon: 'calendar-outline', label: 'My Bookings', screen: 'MyBookings' },
        { icon: 'heart-outline', label: 'Saved Properties', screen: 'SavedProperties' },
        { icon: 'shield-checkmark-outline', label: 'Privacy & Security', screen: 'PrivacySecurity' },
    ];

    const handleLogout = () => {
        Alert.alert('Log Out', 'Are you sure you want to log out?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Log Out', style: 'destructive', onPress: () => console.log('Logged out') },
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Profile</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* User Profile Card */}
                <View style={styles.profileCard}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80' }}
                        style={styles.avatar}
                    />
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>Alex Johnson</Text>
                        <Text style={styles.userEmail}>alex.johnson@example.com</Text>
                    </View>
                    <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('EditProfile')}>
                        <Ionicons name="create-outline" size={20} color="#fff" />
                    </TouchableOpacity>
                </View>

                {/* View Mode Toggle */}
                <View style={styles.viewModeCard}>
                    <Text style={styles.viewModeLabel}>Switch View Mode</Text>
                    <ViewModeToggle />
                </View>

                {/* Become a Host Card - only show in guest mode */}
                {!isHostView && (
                    <TouchableOpacity
                        style={styles.hostCard}
                        onPress={() => navigation.navigate('BecomeHost')}
                        activeOpacity={0.9}
                    >
                        <View style={styles.hostCardContent}>
                            <View style={styles.hostTextContainer}>
                                <Text style={styles.hostTitle}>Become a Host</Text>
                                <Text style={styles.hostSubtitle}>
                                    Earn extra income by listening your property with Basera.
                                </Text>
                            </View>
                            <View style={styles.hostIconContainer}>
                                <Ionicons name="home" size={32} color="#fff" />
                            </View>
                        </View>
                    </TouchableOpacity>
                )}

                {/* Menu Items */}
                <View style={styles.menuContainer}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.menuItem,
                                item.screen === 'Dashboard' && styles.menuItemDashboard
                            ]}
                            onPress={() => item.screen ? navigation.navigate(item.screen) : null}
                        >
                            <View style={[
                                styles.menuIconContainer,
                                item.screen === 'Dashboard' && styles.menuIconDashboard
                            ]}>
                                <Ionicons
                                    name={item.icon as any}
                                    size={22}
                                    color={item.screen === 'Dashboard' ? '#FF385C' : '#333'}
                                />
                            </View>
                            <Text style={[
                                styles.menuLabel,
                                item.screen === 'Dashboard' && styles.menuLabelDashboard
                            ]}>{item.label}</Text>
                            <Ionicons
                                name="chevron-forward"
                                size={20}
                                color={item.screen === 'Dashboard' ? '#FF385C' : '#ccc'}
                            />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Log Out */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={22} color="#FF385C" />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    backButton: {
        marginRight: 16,
    },
    headerTitle: {
        ...Typography.get(20, 'bold'),
        color: '#333',
    },
    content: {
        padding: 20,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 16,
        marginBottom: 24,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 16,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        ...Typography.get(18, '600'),
        color: '#333',
        marginBottom: 4,
    },
    userEmail: {
        ...Typography.get(14),
        color: '#666',
    },
    editButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FF385C',
        justifyContent: 'center',
        alignItems: 'center',
    },
    hostCard: {
        backgroundColor: '#2E2E2E', // Dark card for contrast
        borderRadius: 16,
        marginBottom: 24,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
    },
    hostCardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 24,
    },
    hostTextContainer: {
        flex: 1,
        marginRight: 16,
    },
    hostTitle: {
        ...Typography.get(20, 'bold'),
        color: '#fff',
        marginBottom: 8,
    },
    hostSubtitle: {
        ...Typography.get(14),
        color: '#ccc',
        lineHeight: 20,
    },
    hostIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuContainer: {
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingVertical: 8,
        marginBottom: 24,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f8f9fa',
    },
    menuIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#f8f9fa',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuLabel: {
        flex: 1,
        ...Typography.get(16, '400'),
        color: '#333',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFF0F3',
        paddingVertical: 16,
        borderRadius: 16,
    },
    logoutText: {
        ...Typography.get(16, 'bold'),
        color: '#FF385C',
        marginLeft: 8,
    },
    menuItemDashboard: {
        backgroundColor: '#FFF0F3',
        marginTop: 8,
    },
    menuIconDashboard: {
        backgroundColor: '#fff',
    },
    menuLabelDashboard: {
        color: '#FF385C',
        fontWeight: 'bold',
    },
    viewModeCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    viewModeLabel: {
        ...Typography.get(14, '600'),
        color: '#333',
        marginBottom: 12,
        textAlign: 'center',
    },
});
