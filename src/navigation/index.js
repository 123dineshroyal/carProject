import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, StyleSheet } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import HomeScreen from '../Screen/HomeScreen';
import ProductDetailScreen from '../Screen/ProductDetailScreen';
import CartScreen from '../Screen/CartScreen';
import { COLORS } from '../constants/themes';
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { RouteName } from './RouteName'


const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const Home = () => {
    return (
        <View>
            <Text>Hello Home Page</Text>
        </View>
    );
};

const MyHomeStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{ headerShown: false }}

        >
            <Stack.Screen name={RouteName.HOME_SCREEN} component={HomeScreen} />
            <Stack.Screen name={RouteName.PRODUCT_DETAILS_SCREEN} component={ProductDetailScreen} />
        </Stack.Navigator>
    );
};

const RootNavigator = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarShowLabel: false,
                    tabBarActiveTintColor: COLORS.secondary,
                }}

            >
                <Tab.Screen
                    name={RouteName.HOME_STACK}
                    component={MyHomeStack}
                    options={{
                        tabBarIcon: ({ color, size, focused }) => {
                            return <Entypo name={'home'} color={color} size={size} />;
                        },
                    }}
                />
                <Tab.Screen
                    name={RouteName.REORDER}
                    component={Home}
                    options={{
                        tabBarIcon: ({ color, size }) => {
                            return (
                                <FontAwesome name={'heart-o'} color={color} size={size} />
                            );
                        },
                    }}
                />
                <Tab.Screen
                    name={RouteName.CART_SCREEN}
                    component={CartScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => {
                            const { carts } = useContext(CartContext);
                            return (
                                <View style={styles.cartCountContain}>
                                    <MaterialCommunityIcons
                                        name={'cart'}
                                        color={color}
                                        size={size}
                                    />
                                    <View
                                        style={[styles.cartCount, { backgroundColor: color }]}
                                    >
                                        <Text style={styles.cartCountText}>{carts?.length}</Text>
                                    </View>
                                </View>
                            );
                        },
                    }}
                />
                <Tab.Screen
                    name={RouteName.PROFILE}
                    component={Home}
                    options={{
                        tabBarIcon: ({ color, size }) => {
                            return <FontAwesome6 name={'user'} color={color} size={size} />;
                        },
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    )
}
export default RootNavigator;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    cartCount: {
        height: 14,
        width: 14,
        borderRadius: 7,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: -10,
        right: -5,
    },
    cartCountContain: {
        position: 'relative',
    },
    cartCountText: {
        fontSize: 10,
        color: COLORS.onPrimary,
        fontWeight: '500',
    },
});