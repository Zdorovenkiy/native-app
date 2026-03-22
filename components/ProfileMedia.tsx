import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, SectionList } from 'react-native';

export const ProfileMedia = () => {
    const DATA = [
        {
            title: 'Main dishes',
            data: ['Pizza', 'Burger', 'Risotto'],
        },
        {
            title: 'Sides',
            data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
        },
        {
            title: 'Drinks',
            data: ['Water', 'Coke', 'Beer'],
        },
        {
            title: 'Desserts',
            data: ['Cheese Cake', 'Ice Cream'],
        },
      ];

    return (
    <View style={styles.container}>
        <View style={styles.mediaSection}>
            <TouchableOpacity onPress={() => console.log('1 нажато')}>
                <Text style={styles.mediaTitle}>Фото</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => console.log('2 нажато')}>
                <Text style={styles.mediaTitle}>Видео</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => console.log('3 нажато')}>
                <Text style={styles.mediaTitle}>Аудио</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => console.log('3 нажато')}>
                <Text style={styles.mediaTitle}>Ссылки</Text>
            </TouchableOpacity>
        </View>

        <SectionList
            sections={DATA}
            keyExtractor={(item, index) => item + index}
            renderItem={({item}) => (
            <View style={styles.item}>
                <Ionicons name="ellipsis-horizontal-outline" size={24} color="#FFFFFF" />
                <Text style={styles.title}>{item}</Text>
            </View>
            )}
            renderSectionHeader={({section: {title}}) => (
            <Text style={styles.header}>{title}</Text>
            )}
        />
    </View>
  );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
        padding: 16,
        backgroundColor: '#3D3D3D',
        gap: 20
    },
    mediaSection: {
        flexDirection: "row",
        justifyContent: "space-evenly"
    },
    mediaTitle: {
        fontSize: 14,
        color: "#FFFFFF"
    },
    item: {
        flexDirection: "row",
        gap: 7
    },
    header: {
        fontSize: 14,
        color: "#FFFFFF",
        marginBottom: 15
    },
    title: {
        fontSize: 14,
        color: "#FFFFFF"
    },
  });
  