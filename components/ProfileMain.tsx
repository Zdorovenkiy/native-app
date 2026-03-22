import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export const ProfileMain = () => {
  return (
    <View style={styles.container}>
            <TouchableOpacity
                onPress={() => console.log('Поиск нажат')}
                style={styles.backButton}
            >
                <Ionicons name="chevron-back-outline" size={24} color="#FFFFFF" />
            </TouchableOpacity> 
            <Image
              source={{ uri: 'https://empowher.org/wp-content/uploads/2021/03/image-placeholder-350x350-1.png' }} // Замените на ваш URL изображения
              style={styles.image}
            />
            <View style={styles.userContainerText}>
                <Text style={styles.userName}>Ксения</Text>
                <Text style={styles.status}>была в сети в 16:30</Text>
            </View>
    </View>
  );
};

const styles = StyleSheet.create({
    backButton: {
        position: "absolute",
        top: 0,
        left: 20
    },
    container: {
        alignItems: "center",
        gap: 15,
        width: "100%"
    },
    userContainerText: {
        justifyContent: "center",
        alignItems: "center",
        gap: 1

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
        width: 90,
        height: 90,
        borderRadius: 91,
        alignItems: 'center',
        alignContent: "center",
        justifyContent: "center"
      },
  });