import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import PetListScreen from '../screens/PetListScreen';
import PetDetailScreen from '../screens/PetDetailScreen';
import RegisterPetScreen from '../screens/RegisterPetScreen';
import TipsScreen from '../screens/TipsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack navigator for the "Mascotas" flow
const PetListStack = () => {
  return (
    <Stack.Navigator initialRouteName="PetListScreen">
      <Stack.Screen 
        name="PetListScreen" 
        component={PetListScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="PetDetailScreen" 
        component={PetDetailScreen} 
        // Title will be dynamically set using navigation.setOptions in PetDetailScreen
      />
    </Stack.Navigator>
  );
};

// Main App tab navigator
const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      }}
    >
      <Tab.Screen 
        name="Mascotas" 
        component={PetListStack} 
        options={{
          tabBarIcon: () => null, // Icons can be added here
          tabBarLabelStyle: { fontSize: 16, marginBottom: 12 },
        }}
      />
      <Tab.Screen 
        name="Registrar" 
        component={RegisterPetScreen} 
        options={{
          tabBarIcon: () => null,
          tabBarLabelStyle: { fontSize: 16, marginBottom: 12 },
        }}
      />
      <Tab.Screen 
        name="Consejos" 
        component={TipsScreen} 
        options={{
          tabBarIcon: () => null,
          tabBarLabelStyle: { fontSize: 16, marginBottom: 12 },
        }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
