import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";

const LoginScreen = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation();

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Por favor ingresar todos los campos");
        }

        setLoading(true);

        setTimeout(()=> {
            setLoading(false);

            if (email.includes("admin")) {
                navigation.navigate("AdminDashboard")
            } else if (email.includes("student")) {
                navigation.navigate("StudentDashboard")
            } else if (email.includes("tutor")) {
                navigation.navigate("TutorDashboard")
            } else {
                Alert.alert("Por favor ingresar un usuario valido");
            }

            // admin@ucundinamarca.edu.co
            // tutor@ucundinamarca.edu.co
            // student@ucundinamarca.edu.co
        }, 1500)
    }

    return (
        <View className="flex-1 justify-center px-6 bg-gray-50">
            <Text className="text-3xl font-bold text-center mb-2 text-blue-500">Tutorias Ucundinamarca</Text>
            <Text className="text-lg text-center mb-8 text-gray-500">
                Control y Seguimiento de Trabajos de Grado
            </Text>

            <View className="bg-white p-6 rounded-lg shadow-md">
                <TextInput
                    placeholder="email@ucundinamarca.edu.co"
                    value={email}
                    onChangeText={setEmail}
                    className="border border-gray-300 rounded-lg border-solid p-4 mb-4"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TextInput
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    className="border border-gray-300 rounded-lg border-solid p-4 mb-4"
                    secureTextEntry
                />
                <TouchableOpacity
                    onPress={handleLogin}
                    className="bg-blue-500 rounded-lg items-center p-4"
                    disabled={loading}
                >
                    {loading ?
                        (<ActivityIndicator color="white" />) :
                        (<Text className="text-white font-semibold text-lg">Iniciar Seccion</Text>)
                    }
                </TouchableOpacity>
            </View>

            <Text className="text-center mt-6 text-gray-500">
                Usa: admin@ucundinamarca.edu.co / tutor@ucundinamarca.edu.co / student@ucundinamarca.edu.co
            </Text>
        </View>
    );
};

export default LoginScreen;