import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import {TTabParams, TStackParams} from '../types/navigation';
import HomeScreen from '../screens/Home/HomeScreen';
import PaymentsScreen from '../screens/Payments/PaymentsScreen';
import HistoryScreen from '../screens/History/HistoryScreen';
import AnalyticsScreen from '../screens/Analytics/AnalyticsScreen';
import ChatsScreen from '../screens/Chats/ChatsScreen';
import NotificationsScreen from '../screens/Notifications/NotificationsScreen';

import {
  HomeIcon,
  PaymentsIcon,
  HistoryIcon,
  AnalyticsIcon,
  ChatsIcon,
} from '../assets/icons';

const Tab = createBottomTabNavigator<TTabParams>();
const HomeStack = createStackNavigator<TStackParams>();

const HomeStackNavigator = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {backgroundColor: '#000000'},
      }}>
      <HomeStack.Screen name="HomeScreen" component={HomeScreen} />
      <HomeStack.Screen
        name="NotificationsScreen"
        component={NotificationsScreen}
      />
    </HomeStack.Navigator>
  );
};

const renderHomeIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => <HomeIcon color={focused ? '#FE5900' : color} />;

const renderPaymentsIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => <PaymentsIcon color={focused ? '#FE5900' : color} />;

const renderHistoryIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => <HistoryIcon color={focused ? '#FE5900' : color} />;

const renderAnalyticsIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => <AnalyticsIcon color={focused ? '#FE5900' : color} />;

const renderChatsIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => <ChatsIcon color={focused ? '#FE5900' : color} />;

const TabNavigator = () => {
  return (
    <Tab.Navigator
      detachInactiveScreens={false}
      screenOptions={{
        headerShown: false,
        lazy: false,
        tabBarStyle: {
          backgroundColor: '#000000',
          borderTopWidth: 0,
          borderTopColor: 'transparent',
          elevation: 0,
          shadowOpacity: 0,
          shadowOffset: {
            width: 0,
            height: 0,
          },
          height: 80,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: '#FFFFFF',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          lazy: false,
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="Payments"
        component={PaymentsScreen}
        options={{
          lazy: false,
          tabBarIcon: renderPaymentsIcon,
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          lazy: false,
          tabBarIcon: renderHistoryIcon,
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          lazy: false,
          tabBarIcon: renderAnalyticsIcon,
        }}
      />
      <Tab.Screen
        name="Chats"
        component={ChatsScreen}
        options={{
          lazy: false,
          tabBarIcon: renderChatsIcon,
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
