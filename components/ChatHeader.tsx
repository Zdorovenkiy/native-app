import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Button, StyleSheet, TextInput, View, Text, Image, TouchableOpacity } from "react-native";


// interface ChatHeaderProps {
//     isUser: boolean,
// }

export function ChatHeader () {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => console.log('Поиск нажат')}
            >
                <Ionicons name="chevron-back-outline" size={24} color="#FFFFFF" />
            </TouchableOpacity> 
            <View style={styles.userContainer}>
                <Image
                  source={{ uri: 'https://empowher.org/wp-content/uploads/2021/03/image-placeholder-350x350-1.png' }} // Замените на ваш URL изображения
                  style={styles.image}
                />
                <View style={styles.userContainerText}>
                    <Text style={styles.userName}>Ксения</Text>
                    <Text style={styles.status}>была в сети в 16:30</Text>
                </View>
            </View>
            <TouchableOpacity
                onPress={() => console.log('Поиск нажат')}
            >
                <Ionicons name="ellipsis-horizontal-outline" size={24} color="#FFFFFF" />
            </TouchableOpacity> 
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 21,
        paddingVertical: 11,
        backgroundColor: "#252525"
    },
    userContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 25
    },
    userContainerText: {
        justifyContent: "center",
        alignItems: "center",

    },
    userName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    status: {
        fontSize: 9,
        color: '#D3D3D3',
    },
    image: {
        width: 28,
        height: 28,
        borderRadius: 91,
        alignItems: 'center',
        alignContent: "center",
        justifyContent: "center"
    },
  });