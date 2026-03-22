import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SlideProfile } from './SlideProfile';
import Icon from "react-native-vector-icons/FontAwesome";


export const SlideNav = () => {
  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.button}>
            <Icon name="comment" size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>Добавить контакт</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
            <Icon name="comment" size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>Создать группу</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
            <Icon name="user-o" size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>Зайти в чат с ИИ</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button}>
            <Icon name="cog" size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>Зайти в настройки</Text>
        </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        gap: 15,
        padding: 25,
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        gap: 15
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 15,
    },
});