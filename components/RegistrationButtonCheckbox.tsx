import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export const CheckboxButton = ({ label, isSelected, onPress }: { label: any, isSelected: any, onPress: any }) => {
  return (
    <TouchableOpacity
      style={[styles.button, isSelected && styles.selectedButton]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export const App = () => {
  const [selectedButtons, setSelectedButtons] = useState<string[]>([]);

  const toggleButton = (label: any) => {
    setSelectedButtons((prev: any) =>
      prev.includes(label)
        ? prev.filter((item: any) => item !== label) // Убираем элемент, если он уже выбран
        : [...prev, label] // Добавляем элемент, если он не выбран
    );
  };

  return (
    <View style={styles.container}>
      <CheckboxButton
        label="Добавить контакт"
        isSelected={selectedButtons.includes('Добавить контакт')}
        onPress={() => toggleButton('Добавить контакт')}
      />
      <CheckboxButton
        label="Создать группу"
        isSelected={selectedButtons.includes('Создать группу')}
        onPress={() => toggleButton('Создать группу')}
      />
      <CheckboxButton
        label="Зайти в чат с ИИ"
        isSelected={selectedButtons.includes('Зайти в чат с ИИ')}
        onPress={() => toggleButton('Зайти в чат с ИИ')}
      />
      <CheckboxButton
        label="Зайти в настройки"
        isSelected={selectedButtons.includes('Зайти в настройки')}
        onPress={() => toggleButton('Зайти в настройки')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  button: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    marginBottom: 10,
    width: '100%',
  },
  selectedButton: {
    backgroundColor: 'grey',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
});