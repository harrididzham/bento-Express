import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';

const MENU_DATA = [
  {
    id: 'A',
    name: 'Chicken Teriyaki Bento',
    category: 'Ayam',
    price: 18.9,
    image: require('../assets/images/set_A.jpeg'),
  },
  {
    id: 'B',
    name: 'Beef Yakiniku Bento',
    category: 'Daging',
    price: 22.5,
    image: require('../assets/images/set_B.jpeg'),
  },
  {
    id: 'C',
    name: 'Salmon Butter Bento',
    category: 'Ikan',
    price: 25.0,
    image: require('../assets/images/set_C.jpeg'),
  },
  {
    id: 'D',
    name: 'Veggie Tofu Bento',
    category: 'Sayur',
    price: 15.0,
    image: require('../assets/images/set_D.jpeg'),
  },
];

export default function MenuScreen({ navigation }) {
  const [search, setSearch] = useState('');

  const filteredMenu = MENU_DATA.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const openDetail = (item) => {
    navigation.navigate('Detail', {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
    });
  };

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => openDetail(item)}
        activeOpacity={0.8}
      >
        <Image
          source={item.image}
          style={styles.foodImage}
        />

        <View style={styles.cardInfo}>
          <Text style={styles.category}>
            {item.category}
          </Text>

          <Text
            style={styles.foodName}
            numberOfLines={2}
          >
            {item.name}
          </Text>

          <Text style={styles.price}>
            RM {item.price.toFixed(2)}
          </Text>
        </View>

        <Text style={styles.arrow}>
          ›
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>

      {/* Search */}
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>
          🔍
        </Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Cari menu..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
      </View>

      <Text style={styles.title}>
        Menu Bento
      </Text>

      <FlatList
        data={filteredMenu}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Menu tidak dijumpai.
            </Text>
          </View>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    padding: 16,
  },

  searchBox: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  searchIcon: {
    fontSize: 18,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#333333',
    outlineStyle: 'none',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 14,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',

    elevation: 2,

    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  foodImage: {
    width: 85,
    height: 85,
    borderRadius: 10,
    backgroundColor: '#EEEEEE',
  },

  cardInfo: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
  },

  category: {
    fontSize: 12,
    color: '#FF8C00',
    fontWeight: 'bold',
    marginBottom: 4,
  },

  foodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },

  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FF8C00',
  },

  arrow: {
    fontSize: 30,
    color: '#FF8C00',
    fontWeight: 'bold',
    paddingHorizontal: 5,
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 40,
  },

  emptyText: {
    fontSize: 16,
    color: '#777777',
  },
});
