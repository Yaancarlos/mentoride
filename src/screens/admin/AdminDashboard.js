import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

const AdminDashboard = () => {
    return (
        <ScrollView className="flex-1 bg-gray-50 p-4">
            <Text className="text-2xl font-bold mb-6 text-gray-800">Panel de Administración</Text>

            <View className="space-y-4">
                <TouchableOpacity className="bg-white p-4 rounded-lg shadow-sm">
                    <Text className="text-lg font-semibold">Gestión de Usuarios</Text>
                    <Text className="text-gray-600">Crear, editar y eliminar usuarios</Text>
                </TouchableOpacity>

                <TouchableOpacity className="bg-white p-4 rounded-lg shadow-sm">
                    <Text className="text-lg font-semibold">Estadísticas de Tutorías</Text>
                    <Text className="text-gray-600">Ver analytics y reportes</Text>
                </TouchableOpacity>

                <TouchableOpacity className="bg-white p-4 rounded-lg shadow-sm">
                    <Text className="text-lg font-semibold">Configuración del Sistema</Text>
                    <Text className="text-gray-600">Ajustes generales</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default AdminDashboard;