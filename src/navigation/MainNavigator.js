/*The main app navigation after login; bottom tab with four tabs: home, cart, orders, 
    and profile. Each stack has it is own stack so you can go deeper*/

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZE } from '../constants/theme';
import { useCart } from '../context/CartContext';

//importing all the screens
import HomeScreen from '../screens/customer/HomeScreen';
import VendorScreen from '../screens/customer/VendorScreen';
import CartScreen from '../screens/customer/CartScreen';
import CheckoutScreen from '../screens/customer/CheckoutScreen';
import OrderSuccessScreen from '../screens/customer/OrderSuccessScreen';
import OrdersScreen from '../screens/customer/OrdersScreen';
import OrderDetailScreen from '../screens/customer/OrderDetailScreen';
import BookingScreen from '../screens/customer/BookingScreen';
import ProfileScreen from '../screens/customer/ProfileScreen';
import MenuScreen from '../screens/customer/MenuScreen';
import PromotionsScreen from '../screens/customer/PromotionsScreen';

const tab = createBottomTabNavigator();
const Stack = createStackNavigator();
//Home tab
function HomeStack() {
    return(
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Vendor" component={VendorScreen} />
            <Stack.Screen name="Booking" component={BookingScreen} />
            <Stack.Screen name="Menu" component={MenuScreen} />
            <Stack.Screen name="Promotions" component={PromotionsScreen} />
        </Stack.Navigator>
    );
}

//cart tab stack
function CartStack() {
    return(
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
            <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
        </Stack.Navigator>
    );
}

//orders tab stack
function OrdersStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Orders" component={OrdersScreen} />
            <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        </Stack.Navigator>
    );
}
function ProfileStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Orders" component={ProfileScreen} />
        </Stack.Navigator>
    );
}
//Custom bottom tab bar
function CustomTabBar({ state, navigation }) {
    const insets = useSafeAreaInsets();
    const { totalItems } = useCart();

    const tabs = [
        { route: 'HomeTab', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
        { route: 'CartTab', label: 'Cart', icon: 'bag-outline', activeIcon: 'bag' },
        { route: 'OrdersTab', label: 'Orders', icon: 'receipt-outline', activeIcon: 'receipt' },
        { route: 'ProfileTab', label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
    ];

    return (
        <View style={{
            flexDirection: 'row',
            backgroundColor: COLORS.card,
            borderTopWidth: 1,
            borderTopColor: COLORS.border,
            paddingBottom: insets.bottom + 4,
            paddingTop: 10,
        }}>
            {tabs.map((tab, index) => {
                const focused = state.index ===index;

                return (
                    <TouchableOpacity
                    key={tab.route}
                    onPress={() => navigation.navigate(tab.route)}
                    style={{ flex: 1, alignItems: 'center' }}
                    activeOpacity={0,7}
                    >
                        {/*The cart badge, it is only shown on Cart tab when items exist.*/}
                        <View style={{ position: 'relative' }}>
                            <Ionicons
                                name={focused ? tab.activeIcon : tab.icon}
                                size={22}
                                color={focused ? COLORS.primary : COLORS.textMuted}
                            />
                            {tab.route === 'CartTab' && totalItems > 0 && (
                                <View style={{
                                    position: 'absolute',
                                    top: -4,
                                    right: -6,
                                    backgroundColor: COLORS.primary,
                                    borderRadius: 99,
                                    minWidth: 16,
                                    height: 16,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    paddingHorizontal: 3,
                                }}>
                                    <Text style={{ fontSize: 9, fontWeight: '700', color: '#0A0A0F'}}>
                                        {totalItems > 99 ? '99+' : totalItems}
                                    </Text>
                                </View>    
                            )}    
                        </View>

                        <Text style={{
                            fontSize: FONT_SIZE.xs,
                            marginTop: 3,
                            color: focused ? COLORS.primary : COLORS.textMuted,
                            fontWeight: focused ? '600' : '400'
                        }}>
                            {tab.label}
                        </Text>

                        {/** Active indicator dot */}
                        {focused && (
                            <View style={{
                                width:16, height: 3,
                                backgroundColor: COLORS.primary,
                                borderRadius: 2,
                                marginTop: 2,
                            }} />
                        )}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

//Main tabs
export default function MainNavigator() {
    return( 
        <tab.Navigator
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{ headerShown: false }}
        >
            <tab.Screen name="HomeTab" component={HomeStack} />
            <tab.Screen name="CartTab" component={CartStack} />
            <tab.Screen name="OrdersTab" component={OrdersStack} />
            <tab.Screen name="ProfileTab" component={ProfileStack} />
        </tab.Navigator>    
    );
}