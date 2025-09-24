import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import StudentDashboard from "@/src/screens/student/StudentDashboard";

const Stack = createStackNavigator();

const StudentStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="StudentDashboard" component={StudentDashboard} />
        </Stack.Navigator>
    );
};

export default StudentStack;