import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SlideProfile } from './SlideProfile';
import Icon from "react-native-vector-icons/FontAwesome";
import { BlurView } from 'expo-blur';


export const RegistrationButton = () => {
    return (
        <BlurView 
            intensity={20}
        >
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Далее</Text>
            </TouchableOpacity>
        </BlurView>
    );
};

const styles = StyleSheet.create({
    button: {
        width: 141,
        height: 63,
        borderColor: "#E8E8E8",
        borderWidth: 1,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center"
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 24,
    },
});