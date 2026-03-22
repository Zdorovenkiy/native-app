import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export const ProfileAbout = () => {
  return (
    <View style={styles.container}>
        <TouchableOpacity
            onPress={() => console.log('Поиск нажат')}
            style={styles.moreButton}
        >
            <Ionicons name="ellipsis-horizontal-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity> 
        
        <View style={styles.contactInfoTop}>
            <Text style={styles.title}>Мобильный</Text>
            <Text style={styles.text}>+7 929 379 12 01</Text>
        </View>

        <View style={styles.contactInfoMiddle}>
            <Text style={styles.title}>Ник:</Text>
            <Text style={styles.text}>@ksuuu</Text>
        </View>

        <View style={styles.contactInfoBottom}>
            <Text style={styles.title}>О себе</Text>
            <Text style={styles.text}>Люблю комедию, архитектуру и меееееееемы</Text>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    borderRadius: 20,
    backgroundColor: '#3D3D3D',
  },
  moreButton: {
    position: "absolute",
    top: 20,
    right: 25
  },
  contactInfoTop: {
    paddingHorizontal: 30,
    paddingBottom: 15,
    gap: 7
  },
  contactInfoMiddle: {
    borderColor: "#030303",
    borderBottomWidth: 1,
    borderTopWidth: 1,
    paddingHorizontal: 30,
    paddingVertical: 15,
    gap: 7
  },
  contactInfoBottom: {
    paddingTop: 15,
    paddingHorizontal: 30,
    gap: 7
  },
  title: {
    fontSize: 14,
    color: "#FFFFFF"
  },
  text: {
    fontSize: 14,
    color: "#D3D3D3"
  },
});