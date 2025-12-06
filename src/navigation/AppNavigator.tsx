import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import { DetailsScreen } from '../screens/DetailsScreen';
import { Farmhouse } from '../types/farmhouse';

export type RootStackParamList = {
    Main: undefined;
    Details: { farmhouse: Farmhouse };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

import { Typography } from '../constants/typography';

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerTitleStyle: Typography.get(18, '600') as any,
                }}
            >
                <Stack.Screen
                    name="Main"
                    component={BottomTabNavigator}
                    options={{ headerShown: false }}
                />
                <Stack.Screen name="Details" component={DetailsScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
