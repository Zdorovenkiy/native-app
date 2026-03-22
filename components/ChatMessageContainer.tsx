import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Button, StyleSheet, TextInput, View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";


interface ChatMessageContainerProps {
    isUser: boolean,
}

export function ChatMessageContainer ({isUser}: ChatMessageContainerProps) {
    return (
        isUser ? (
            <View style={styles.userMessage}>
                <Text style={styles.messageText}>Привет! Нравится Slipknot?</Text>
                <Text style={styles.userTime}>16:20</Text>
                <Icon style={styles.icon} name="checkmark-done-sharp" size={12} color="#FFFFFF" />
            </View>
        ) : (
            <View style={styles.personMessage}>
                <Text style={styles.messageText}>Привет! Нравится Slipknot?</Text>
                <Text style={styles.personTime}>16:20</Text>
            </View>

        )
    );
}

const styles = StyleSheet.create({

    personMessage: {
        backgroundColor: '#686868',
        padding: 12,
        borderRadius: 11,
        maxWidth: '80%',
        paddingRight: 30
    },
    userMessage: {
        backgroundColor: '#3D3D3D',
        padding: 12,
        borderRadius: 11,
        maxWidth: '80%',
        paddingRight: 42
    },
    messageText: {
        fontSize: 13,
        color: '#FFFFFF',
        fontFamily: "Almarai",
    },
    userTime: {
        fontFamily: "Almarai",
        position: 'absolute',
        fontSize: 9,
        // color: '#8F8F8F',
        color: '#FFFFFF',
        bottom: 7,
        right: 20,
    },
    personTime: {
        fontFamily: "Almarai",
        position: 'absolute',
        fontSize: 9,
        // color: '#8F8F8F',
        color: '#FFFFFF',
        bottom: 7,
        right: 6,
    },
    icon: {
        position: 'absolute',
        bottom: 7,
        right: 6,
    }
  });