import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from '../screens/auth/LoginScreen';
import AdminStack from './AdminStack';
import TutorStack from './TutorStack';
import StudentStack from './StudentStack';

const Stack = createStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="AdminStack" component={AdminStack} />
                <Stack.Screen name="TutorStack" component={TutorStack}/>
                <Stack.Screen name="StudentStack" component={StudentStack}   />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default AppNavigator;