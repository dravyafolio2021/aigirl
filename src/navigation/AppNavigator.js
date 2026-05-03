import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Home, MessageCircle, Settings, UserPlus, Sliders } from 'lucide-react-native';

import HomeScreen from '../screens/HomeScreen';
import ChatScreen from '../screens/ChatScreen';
import CustomizationScreen from '../screens/CustomizationScreen';
import CrushScreen from '../screens/CrushScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            if (route.name === 'Home') return <Home color={color} size={size} />;
            if (route.name === 'Chat') return <MessageCircle color={color} size={size} />;
            if (route.name === 'Customize') return <Sliders color={color} size={size} />;
            if (route.name === 'Crush') return <UserPlus color={color} size={size} />;
          },
          tabBarActiveTintColor: '#e91e63',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Chat" component={ChatScreen} />
        <Tab.Screen name="Customize" component={CustomizationScreen} />
        <Tab.Screen name="Crush" component={CrushScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
