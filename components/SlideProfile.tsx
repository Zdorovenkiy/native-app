import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';

export const SlideProfile = () => {
    return (
        <View style={styles.containerTop}>
            <Image
              source={{ uri: 'https://empowher.org/wp-content/uploads/2021/03/image-placeholder-350x350-1.png' }} // Замените на ваш URL изображения
              style={styles.image}
            />
            <View>
                <Text style={styles.headerTitle}>Махар</Text>
                <Text style={styles.headerText}>@mohov</Text>
            </View>
            <View>
                <Text style={styles.headerTitle}>Интересный факт</Text>
                <Text style={styles.headerText}>Люблю деньги</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    containerTop: {
        backgroundColor: "black",
        padding: 25,
        gap: 18
    },
    image: {
        width: 75,
        height: 75,
        borderRadius: 91,
        alignItems: 'center',
        alignContent: "center",
        justifyContent: "center"
      },
    headerTitle: {
        color: "#FFFFFF",
        fontSize: 15,
    },
    headerText: {
        color: "#C5C5C5",
        fontSize: 13,
    },
});