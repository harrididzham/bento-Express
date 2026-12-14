import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const {
    name,
    price,
    image,
    category,
  } = route.params;

  const [spiceLevel, setSpiceLevel] = useState(1);
  const [note, setNote] = useState('');

  const handleOrder = () => {
    navigation.navigate('OrderSummary', {
      name,
      price,
      spiceLevel,
      note,
      total: price,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Image
        source={image}
        style={styles.image}
      />

      <View style={styles.info}>

        <Text style={styles.category}>
          {category}
        </Text>

        <Text style={styles.name}>
          {name}
        </Text>

        <Text style={styles.price}>
          RM {Number(price).toFixed(2)}
        </Text>

        <View style={styles.line} />

        <Text style={styles.sectionTitle}>
          Tahap Pedas
        </Text>

        <View style={styles.spiceContainer}>
          {[1, 2, 3].map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.spiceButton,
                spiceLevel === level &&
                  styles.spiceButtonActive,
              ]}
              onPress={() => setSpiceLevel(level)}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={`Tahap pedas ${level}`}
              accessibilityState={{
                selected: spiceLevel === level,
              }}
            >
              <Text
                style={[
                  styles.spiceText,
                  spiceLevel === level &&
                    styles.spiceTextActive,
                ]}
              >
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>
          Nota Pesanan
        </Text>

        <TextInput
          style={styles.noteInput}
          placeholder="Contoh: Tidak mahu bawang"
          placeholderTextColor="#999999"
          value={note}
          onChangeText={setNote}
          multiline
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={styles.orderButton}
          onPress={handleOrder}
          activeOpacity={0.8}
          accessibilityRole="button"
        >
          <Text style={styles.orderButtonText}>
            Tambah Pesanan
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },

  content: {
    paddingBottom: 30,
  },

  image: {
    width: '100%',
    height: 260,
    resizeMode: 'cover',
    backgroundColor: '#EEEEEE',
  },

  info: {
    padding: 20,
  },

  category: {
    fontSize: 13,
    color: '#FF8C00',
    fontWeight: 'bold',
    marginBottom: 5,
  },

  name: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },

  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF8C00',
  },

  line: {
    height: 1,
    backgroundColor: '#DDDDDD',
    marginVertical: 20,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },

  spiceContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },

  spiceButton: {
    width: 50,
    height: 45,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF8C00',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    marginRight: 10,
  },

  spiceButtonActive: {
    backgroundColor: '#FF8C00',
  },

  spiceText: {
    color: '#FF8C00',
    fontWeight: 'bold',
    fontSize: 16,
  },

  spiceTextActive: {
    color: '#FFFFFF',
  },

  noteInput: {
    height: 90,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
    fontSize: 15,
    color: '#333333',
  },

  orderButton: {
    height: 50,
    backgroundColor: '#FF8C00',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  orderButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
