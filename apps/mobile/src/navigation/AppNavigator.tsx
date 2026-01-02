import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import { DetailsScreen } from '../screens/DetailsScreen';
import { Farmhouse } from '../types/farmhouse';

import { BookVisitScreen } from '../screens/BookVisitScreen';
import { PaymentBreakdownScreen } from '../screens/PaymentBreakdownScreen';
import { PaymentGatewayScreen } from '../screens/PaymentGatewayScreen';
import { PaymentSuccessScreen } from '../screens/PaymentSuccessScreen';
import { EditProfileScreen } from '../screens/EditProfileScreen';
import { MyBookingsScreen } from '../screens/MyBookingsScreen';
import { SavedPropertiesScreen } from '../screens/SavedPropertiesScreen';
import { PrivacySecurityScreen } from '../screens/PrivacySecurityScreen';
import { LoginScreen } from '../screens/LoginScreen';

export type RootStackParamList = {
    Login: undefined;
    Main: undefined;
    Details: { farmhouse: Farmhouse };
    BookVisit: { farmhouse: Farmhouse };
    PaymentBreakdown: { farmhouse: Farmhouse };
    PaymentGateway: { farmhouse: Farmhouse; amount: number };
    PaymentSuccess: { farmhouse: Farmhouse; amount: number };
    EditProfile: undefined;
    MyBookings: undefined;
    SavedProperties: undefined;
    PrivacySecurity: undefined;
    Admin: undefined;
    Dashboard: undefined;
    BecomeHost: undefined;
    BoostListing: undefined;
    VerifyProperty: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

import { Typography } from '../constants/typography';
import { AdminScreen } from '../screens/AdminScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { HostOnboardingScreen } from '../screens/HostOnboardingScreen';
import { BoostListingScreen } from '../screens/BoostListingScreen';
import { VerifyPropertyScreen } from '../screens/VerifyPropertyScreen';

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerTitleStyle: Typography.get(18, '600') as any,
                    animation: 'slide_from_right', // Native stack animation
                    presentation: 'card',
                }}
                initialRouteName="Login"
            >
                <Stack.Screen
                    name="Login"
                    component={LoginScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="Main"
                    component={BottomTabNavigator}
                    options={{ headerShown: false }}
                />
                <Stack.Screen name="Details" component={DetailsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="BookVisit" component={BookVisitScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PaymentBreakdown" component={PaymentBreakdownScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PaymentGateway" component={PaymentGatewayScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} options={{ headerShown: false }} />
                <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Edit Profile' }} />
                <Stack.Screen name="MyBookings" component={MyBookingsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="SavedProperties" component={SavedPropertiesScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PrivacySecurity" component={PrivacySecurityScreen} options={{ title: 'Privacy & Security' }} />
                <Stack.Screen name="Admin" component={AdminScreen} options={{ title: 'Admin Dashboard' }} />
                <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ headerShown: false }} />
                <Stack.Screen name="BecomeHost" component={HostOnboardingScreen} options={{ headerShown: false }} />
                <Stack.Screen name="BoostListing" component={BoostListingScreen} options={{ headerShown: false }} />
                <Stack.Screen name="VerifyProperty" component={VerifyPropertyScreen} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
