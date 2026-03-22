import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, TouchableOpacity, Text } from "react-native";

interface StartScreenButtonProps {
    title: string,
    onPress: () => void,
    isDark?: boolean,
}

export function StartScreenButton({ title, onPress, isDark = false }: StartScreenButtonProps) {


  return (
    <LinearGradient
        colors={ !isDark ? ["rgba(236, 236, 236, 0.3)", "rgba(57, 59, 62, 0.3)"] : ["rgba(0, 0, 0, 0.7)", "rgba(0, 0, 0, 0.7)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.background}
    >
        <BlurView 
            intensity={20}
            style={styles.blur}
        >
            <TouchableOpacity
                onPress={onPress}
                style={isDark ? styles.darkButton : styles.button}
            >
                <Text style={styles.font}>{title}</Text>
            </TouchableOpacity>
        </BlurView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
    background: {
        borderRadius: 8,
    },
    blur: {
        borderRadius: 8,
    },
    button: {
        borderWidth: 1,
        borderColor: "#FFFFFF",
        borderRadius: 8,
    },
    darkButton: {
        borderWidth: 0.5,
        borderColor: "rgba(0, 0, 0, 0.36)",
        borderRadius: 8,
    },
    font: {
        fontSize: 20,
        fontWeight: 400,
        fontFamily: "Almarai",
        color: "#FFFFFF",
        paddingVertical: 5,
        paddingHorizontal: 20,
    },
  
});