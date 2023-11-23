import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import DetailScreen from '../Screens/DetailScreen'
import HomeScreen from '../Screens/HomeScreen'

const Stack=createNativeStackNavigator();

export default function AppNavigation() {
  return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName='home'>
            <Stack.Screen
                name='home'
                component={HomeScreen}
                options={{headerShown: false}}
            />
            <Stack.Screen
                name='detail'
                component={DetailScreen}
                options={{headerShown: false}}
            />
        </Stack.Navigator>
    </NavigationContainer>
  )
}