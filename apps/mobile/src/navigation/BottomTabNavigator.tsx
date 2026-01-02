import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { HomeScreen } from '../screens/HomeScreen';
import { NearMeScreen } from '../screens/NearMeScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { MyBookingsScreen } from '../screens/MyBookingsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { useViewMode } from '../context/ViewModeContext';

// Host screens
import { DashboardScreen } from '../screens/DashboardScreen';
import { HostBookingsScreen } from '../screens/HostBookingsScreen';
import { HostCalendarScreen } from '../screens/HostCalendarScreen';
import { HostListingsScreen } from '../screens/HostListingsScreen';

const Tab = createBottomTabNavigator();

// Custom tab bar (simplified without toggle)
const CustomTabBar = ({ state, descriptors, navigation }: any) => {
    const { isHostView } = useViewMode();

    return (
        <View style={styles.tabBarWrapper}>
            <View style={styles.tabBar}>
                {state.routes.map((route: any, index: number) => {
                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    let iconName: string;
                    if (isHostView) {
                        // Host tab icons
                        if (route.name === 'Bookings') iconName = isFocused ? 'bookmark' : 'bookmark-outline';
                        else if (route.name === 'Calendar') iconName = isFocused ? 'calendar' : 'calendar-outline';
                        else if (route.name === 'Listings') iconName = isFocused ? 'grid' : 'grid-outline';
                        else if (route.name === 'Dashboard') iconName = isFocused ? 'stats-chart' : 'stats-chart-outline';
                        else if (route.name === 'Profile') iconName = isFocused ? 'person' : 'person-outline';
                        else iconName = 'ellipse';
                    } else {
                        // Guest tab icons
                        if (route.name === 'Home') iconName = isFocused ? 'home' : 'home-outline';
                        else if (route.name === 'Near Me') iconName = isFocused ? 'location' : 'location-outline';
                        else if (route.name === 'Favorites') iconName = isFocused ? 'heart' : 'heart-outline';
                        else if (route.name === 'My Bookings') iconName = isFocused ? 'calendar' : 'calendar-outline';
                        else if (route.name === 'Profile') iconName = isFocused ? 'person' : 'person-outline';
                        else iconName = 'ellipse';
                    }

                    return (
                        <TouchableOpacity
                            key={route.key}
                            style={styles.tabItem}
                            onPress={onPress}
                            activeOpacity={0.7}
                        >
                            <Ionicons
                                name={iconName as any}
                                size={22}
                                color={isFocused ? '#FF385C' : 'gray'}
                            />
                            <Text style={[
                                styles.tabLabel,
                                isFocused && styles.tabLabelActive
                            ]}>
                                {route.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

// Guest tabs
const GuestTabs = () => (
    <Tab.Navigator
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
            headerShown: false,
        }}
    >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Near Me" component={NearMeScreen} />
        <Tab.Screen name="Favorites" component={FavoritesScreen} />
        <Tab.Screen name="My Bookings" component={MyBookingsScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
);

// Host tabs: Bookings, Calendar, Listings, Dashboard, Profile
const HostTabs = () => (
    <Tab.Navigator
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
            headerShown: false,
        }}
    >
        <Tab.Screen name="Bookings" component={HostBookingsScreen} />
        <Tab.Screen name="Calendar" component={HostCalendarScreen} />
        <Tab.Screen name="Listings" component={HostListingsScreen} />
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
);

export const BottomTabNavigator = () => {
    const { isHostView } = useViewMode();

    return isHostView ? <HostTabs /> : <GuestTabs />;
};

const styles = StyleSheet.create({
    tabBarWrapper: {
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    tabBar: {
        flexDirection: 'row',
        height: 56,
        paddingBottom: 8,
        paddingTop: 8,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabLabel: {
        fontSize: 10,
        fontWeight: '600',
        fontFamily: 'Inter_600SemiBold', // Explicit font to prevent text glitches
        color: 'gray',
        marginTop: 2,
    },
    tabLabelActive: {
        color: '#FF385C',
        // fontWeight removed - already 600 in tabLabel base style
    },
});
