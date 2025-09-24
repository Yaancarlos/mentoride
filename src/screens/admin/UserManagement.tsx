import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';

const UserManagement = () => {
    const MOCK_USERS = [
        { id: '1', name: 'Juan Pérez', email: 'juan@ucundinamarca.edu.co', role: 'student' },
        { id: '2', name: 'María García', email: 'maria@ucundinamarca.edu.co', role: 'tutor' },
        { id: '3', name: 'Carlos López', email: 'carlos@ucundinamarca.edu.co', role: 'admin' },
    ]

    const [users, setUsers] = useState(MOCK_USERS);

    const deleteUser = (id: string) => {
        Alert.alert(
            "Eliminar usuario",
            "Estas seguro de eliminar este usuario?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: () => setUsers(users.filter(user => user.id !== id))
                }
            ]
        )
    }

    const renderUserItem = (item:any) => (
        <View className="bg-white p-4 rounded-lg mb-2 shadow-sm">
            <View className="flex-row justify-center items-center">
                <View>
                    <Text className="font-semibold text-lg">{item.name}</Text>
                    <Text className="text-gray-600">{item.email}</Text>
                    <Text className={`text-sm ${
                        item.role === 'admin' ? 'text-red-600' :
                            item.role === 'tutor' ? 'text-blue-600' : 'text-green-600'
                    }`}>
                        {item.role.toUpperCase()}
                    </Text>
                </View>
                <View className="flex-row space-x-2">
                    <TouchableOpacity className="bg-yellow-500 px-3 py-1 rounded">
                        <Text className="text-white">Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="bg-red-500 px-3 py-1 rounded"
                        onPress={() => deleteUser(item.id)}
                    >
                        <Text className="text-white">Eliminar usuario</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-2xl font-bold">Gestión de Usuarios</Text>
                <TouchableOpacity className="bg-blue-600 px-4 py-2 rounded-lg">
                    <Text className="text-white font-semibold">+ Agregar Usuario</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={users}
                renderItem={renderUserItem}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

export default UserManagement;