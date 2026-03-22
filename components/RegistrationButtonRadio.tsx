import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export const RadioButton = ({ label, isSelected, onPress }: { label: any, isSelected: any, onPress: any }) => {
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

export const RegistrationButtonRadio = () => {
    const [selectedButton, setSelectedButton] = useState(null);

    const handlePress = (label: any) => {
      setSelectedButton(label); // Выбираем только одну кнопку
    };

  return (
    <View style={styles.container}>
      <RadioButton
        label="Добавить контакт"
        isSelected={selectedButton === 'Добавить контакт'}
        onPress={() => handlePress('Добавить контакт')}
      />
      <RadioButton
        label="Создать группу"
        isSelected={selectedButton === 'Создать группу'}
        onPress={() => handlePress('Создать группу')}
      />
      <RadioButton
        label="Зайти в чат с ИИ"
        isSelected={selectedButton === 'Зайти в чат с ИИ'}
        onPress={() => handlePress('Зайти в чат с ИИ')}
      />
      <RadioButton
        label="Зайти в настройки"
        isSelected={selectedButton === 'Зайти в настройки'}
        onPress={() => handlePress('Зайти в настройки')}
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