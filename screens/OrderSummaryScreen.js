import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function OrderSummaryScreen({
  route,
  navigation,
}) {
  const {
    name,
    price,
    spiceLevel,
    note,
    total,
  } = route.params;

  const handleSubmit = () => {
    Alert.alert(
      'Pesanan Berjaya',
      'Pesanan anda telah dihantar!',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Menu'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>
          Ringkasan Pesanan
        </Text>

        <View style={styles.line} />

        <Text style={styles.label}>
          Menu
        </Text>

        <Text style={styles.value}>
          {name}
        </Text>

        <Text style={styles.label}>
          Harga
        </Text>

        <Text style={styles.value}>
          RM {Number(price).toFixed(2)}
        </Text>

        <Text style={styles.label}>
          Tahap Pedas
        </Text>

        <Text style={styles.value}>
          {spiceLevel}
        </Text>

        <Text style={styles.label}>
          Nota
        </Text>

        <Text style={styles.value}>
          {note || 'Tiada nota'}
        </Text>

        <View style={styles.totalBox}>

          <Text style={styles.totalLabel}>
            Jumlah
          </Text>

          <Text style={styles.total}>
            RM {Number(total).toFixed(2)}
          </Text>

        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          activeOpacity={0.8}
          accessibilityRole="button"
        >
          <Text style={styles.submitText}>
            Hantar Pesanan
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('Menu')}
          activeOpacity={0.8}
          accessibilityRole="button"
        >
          <Text style={styles.backText}>
            Kembali ke Menu
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    padding: 16,
    justifyContent: 'center',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,

    elevation: 3,

    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#333333',
  },

  line: {
    height: 1,
    backgroundColor: '#DDDDDD',
    marginVertical: 18,
  },

  label: {
    fontSize: 13,
    color: '#777777',
    marginTop: 12,
    marginBottom: 3,
  },

  value: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '600',
  },

  totalBox: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#DDDDDD',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },

  total: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FF8C00',
  },

  submitButton: {
    height: 50,
    backgroundColor: '#FF8C00',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  backButton: {
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FF8C00',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  backText: {
    color: '#FF8C00',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
