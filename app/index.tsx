import HomeScreen from "@/app-example/app/(tabs)";
import { ChatContainer } from "@/components/ChatContainer";
import { ChatHeader } from "@/components/ChatHeader";
import { ChatMessageContainer } from "@/components/ChatMessageContainer";
import { ChatMessageInput } from "@/components/ChatMessageInput";
import { Header } from "@/components/Header";
import { ProfileAbout } from "@/components/ProfileAbout";
import { ProfileMain } from "@/components/ProfileMain";
import { ProfileMedia } from "@/components/ProfileMedia";
import { RegistrationButton } from "@/components/RegistrationButton";
import { App, CheckboxButton } from "@/components/RegistrationButtonCheckbox";
import { SlideBar } from "@/components/SlideBar";
import { StartScreenButton } from "@/components/StartScreenButton";
import { StartScreenInput } from "@/components/StartScreenInput";
import { NavigationContainer } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";
import { useState } from "react";
import { Text, View, StyleSheet, TextInput } from "react-native";

export default function Index() {
    const [selectedButtons, setSelectedButtons] = useState<string[]>([]);
    
    const toggleButton = (label: any) => {
      setSelectedButtons((prev: any) =>
        prev.includes(label)
          ? prev.filter((item: any) => item !== label) // Убираем элемент, если он уже выбран
          : [...prev, label] // Добавляем элемент, если он не выбран
      );
    };

  return (
    <View
        style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        }}
    >
        <LinearGradient
            colors={['#252525', '#252525', '#3D3D3D']}
            locations={[0.0957, 0.3345, 0.6148]} // Соответствует процентам
            start={{ x: 1.3, y: 0 }} // Приблизительно 192.73°
            end={{ x: 0, y: 1 }}
            style={styles.background}
        />
        {/* <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                />
            </Stack.Navigator>
        </NavigationContainer> */}
    </View>
  );
}

const styles = StyleSheet.create({
    input: {
        width: 265,
        borderRadius: 8,
        borderWidth: 0.5,
        borderColor: "rgba(242, 240, 237, 1)",
        backgroundColor: "rgba(50, 50, 50, 1)",
        color: "rgba(242, 240, 237, 1)",
        fontSize: 18,
        paddingHorizontal: 14,
    },
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'orange',
    },
    background: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      height: "100%",
    },
    button: {
      padding: 15,
      alignItems: 'center',
      borderRadius: 5,
    },
    text: {
      backgroundColor: 'transparent',
      fontSize: 15,
      color: '#fff',
    },
  });
