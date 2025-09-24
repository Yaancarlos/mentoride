import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from '../screens/auth/LoginScreen';
import AdminDashboard from '../screens/admin/AdminDashboard';
import TutorDashboard from '../screens/tutor/TutorDashboard';
import StudentDashboard from '../screens/student/StudentDashboard';

const Stack = createStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AdminDashboard" component={AdminDashboard} options={{ title: 'Admin Dashboard' }} />
                <Stack.Screen name="TutorDashboard" component={TutorDashboard} options={{ title: 'Tutor Dashboard' }} />
                <Stack.Screen name="StudentDashboard" component={StudentDashboard}  options={{ title: 'Student Dashboard' }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default AppNavigator;