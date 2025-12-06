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

export type RootStackParamList = {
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
};

const Stack = createNativeStackNavigator<RootStackParamList>();

import { Typography } from '../constants/typography';

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerTitleStyle: Typography.get(18, '600') as any,
                    animation: 'slide_from_right', // Native stack animation
                    presentation: 'card',
                }}
            >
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
                <Stack.Screen name="MyBookings" component={MyBookingsScreen} options={{ title: 'My Bookings' }} />
                <Stack.Screen name="SavedProperties" component={SavedPropertiesScreen} options={{ title: 'Saved Properties' }} />
                <Stack.Screen name="PrivacySecurity" component={PrivacySecurityScreen} options={{ title: 'Privacy & Security' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
