import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import TutorDashboard from "@/src/screens/tutor/TutorDashboard";

const Stack = createStackNavigator();

const TutorStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="TutorDashboard" component={TutorDashboard} />
        </Stack.Navigator>
    );
};

export default TutorStack;