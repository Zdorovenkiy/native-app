import { StyleSheet, TextInput } from "react-native";

interface StartScreenInputProps {
    title: string,
}

export function StartScreenInput ({ title }: StartScreenInputProps) {
  return (
    <TextInput
        style={styles.input}
        placeholder={title}
        placeholderTextColor="#F2F0ED"
    />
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
});