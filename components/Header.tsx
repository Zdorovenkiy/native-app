import { Ionicons } from "@expo/vector-icons";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer } from "@react-navigation/native";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

function GroupsScreen(e: any) {
    console.log(e);
    
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Группы</Text>
      </View>
    );
  }


export function Header() {
    const data = [
        { id: '1', name: 'Чат 1' },
        { id: '2', name: 'Чат 2' },
        { id: '3', name: 'Чат 3' },
        // Добавьте больше элементов по мере необходимости
      ];
  return (
    <View style={styles.header}>
      {/* Кнопка бургер-меню */}
      <TouchableOpacity onPress={() => console.log('Меню нажато')}>
        <Ionicons name="menu" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      <View style={styles.headerNav}>
        <TouchableOpacity onPress={() => console.log('1 нажато')}>
            <Text style={styles.headerText}>Все</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => console.log('2 нажато')}>
            <Text style={styles.headerText}>Чаты</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => console.log('3 нажато')}>
            <Text style={styles.headerText}>Группы</Text>
        </TouchableOpacity>
      </View>

      {/* Кнопка с лупой (поиск) */}
      <TouchableOpacity onPress={() => console.log('Поиск нажат')}>
        <Ionicons name="search" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    header: {
        width: "100%",
        flexDirection: 'row',
        justifyContent: 'space-between', // Распределение пространства между элементами
        alignItems: 'center', // Выравнивание по центру по вертикали
        paddingVertical: 15,
        paddingHorizontal: 10, // Отступы по бокам
        backgroundColor: '#252525',
    },
    headerNav: {
        flexDirection: 'row',
        gap: 35
    },
    headerText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: "#FFFFFF"
    },
  });