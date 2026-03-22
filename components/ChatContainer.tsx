import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export const ChatContainer = () => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://empowher.org/wp-content/uploads/2021/03/image-placeholder-350x350-1.png' }} // Замените на ваш URL изображения
        style={styles.image}
      />
      {/* <View style={styles.textContainer}>
        <View>
            <Text style={styles.headerText}>Инноваторы</Text>
        </View>
        <View>
            <Text style={styles.text}>А ты знаешь, почему во времена паден...</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.likeButton}
        onPress={() => console.log('Поиск нажат')}
        >
        <Ionicons name="heart" size={24} color="#FFFFFF" />
      </TouchableOpacity> */}
      <View style={styles.content}>
        <TouchableOpacity style={styles.buttonTop}>
          <Text style={styles.buttonText}>Добавить в избранное</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonBottom}>
          <Text style={styles.deleteText}>Удалить</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#3D3D3D',
    // width: "100%",
    alignSelf: "stretch",
    height: 84,
    flexDirection: 'row',
    borderRadius: 20,
    borderColor: "white",
    borderWidth: 1,
    alignItems: 'center',
    // marginHorizontal: 20,
    paddingHorizontal: 30,
    // paddingInlineEnd: 30,
    // paddingLeft: 30,
    // padding: 30,
    gap: 26
  },
  textContainer: {
    gap: 9
  },
  headerText: {
    fontSize: 15,
    fontWeight: 400,
    color: "#FFFFFF",
    fontFamily: "Almarai",
  },
  text: {
    fontSize: 13,
    fontWeight: 400,
    fontFamily: "Almarai",
    color: "#C5C5C5",
  },
  image: {
    width: 52,
    height: 52,
    borderRadius: 91,
    alignItems: 'center',
    alignContent: "center",
    justifyContent: "center"
  },
  likeButton: {
    top: 23,
    right: 17,
    position: "absolute",
  },
  content: {
    width: "100%",
    gap: 3,
    paddingRight: 60,
    paddingVertical: 30
  },
  buttonTop: {
    backgroundColor: "#252525",
    width: "100%",
    borderStartStartRadius: 13,
    borderEndStartRadius: 13,
    paddingLeft: 13
  },
  buttonBottom: {
    backgroundColor: "#252525",
    width: "100%",
    borderStartEndRadius: 13,
    borderEndEndRadius: 13,
    paddingLeft: 13
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  deleteText: {
    color: "red",
    fontSize: 16,
  },
});