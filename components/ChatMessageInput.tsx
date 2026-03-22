import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Button, StyleSheet, TextInput, View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";


// interface StartScreenInputProps {
//     title: string,
// }

export function ChatMessageInput () {
    const [message, setMessage] = useState('');

    const handleSend = () => {
      // Логика для отправки сообщения
      console.log('Сообщение отправлено:', message);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={handleSend}
            >
                <Icon name="paperclip" size={30} color="#FFFFFF" />
            </TouchableOpacity>
            <TextInput
                style={styles.input}
                onChangeText={setMessage}
                value={message}
                placeholder="Введите сообщение..."
            />
            <TouchableOpacity
                onPress={handleSend}
            >
                <Ionicons name="paper-plane" size={24} color="#FFFFFF" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 22,
        width: "100%",
        height: 75,
        backgroundColor: "#252525",
        alignItems: 'center',
    },
    input: {
        height: 30,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 17,
        paddingVertical: 0,
        width: "80%",
        borderRadius: 10,
        fontSize: 13,
    },
  });