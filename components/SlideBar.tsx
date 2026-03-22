import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SlideProfile } from './SlideProfile';
import { SlideNav } from './SlideNav';

export const SlideBar = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
        <SlideProfile />
        <SlideNav />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#252525',
        width: 275
    },
});