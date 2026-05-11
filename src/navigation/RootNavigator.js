/*Basically the traffic controller of the app,
    if the user is logged in show the main app and if they are not show the login screen.
    Also the login spinner while checking saved login.*/

import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/theme';
import AuthNavigation from  './AuthNavigator';
import MainNavigator from './MainNavigator.js';

export default function RootNavigator(){
    const {user, loading} = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center'}}>
                <ActivityIndicator color={COLORS.primary} size="large" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {user ? <MainNavigator /> : <AuthNavigator />}
        </NavigationContainer>
    );
}