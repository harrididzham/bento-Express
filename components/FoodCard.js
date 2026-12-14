import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';

export default function FoodCard({
  item,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.82}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, RM ${Number(
        item.price
      ).toFixed(2)}`}
    >
      <Image
        source={item.image}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.category}>
          {item.category}
        </Text>

        <Text
          style={styles.name}
          numberOfLines={2}
        >
          {item.name}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            RM {Number(item.price).toFixed(2)}
          </Text>

          <View style={styles.arrow}>
            <Text style={styles.arrowText}>
              ›
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 112,
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,

    elevation: 3,
  },

  image: {
    width: 94,
    height: 94,
    borderRadius: 14,
    backgroundColor: '#EEEEEE',
  },

  info: {
    flex: 1,
    marginLeft: 13,
    minWidth: 0,
  },

  category: {
    fontSize: 11,
    color: '#FF8C00',
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 3,
  },

  name: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '800',
    color: '#222222',
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },

  price: {
    fontSize: 16,
    color: '#FF8C00',
    fontWeight: '800',
  },

  arrow: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFF3E4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  arrowText: {
    color: '#FF8C00',
    fontSize: 25,
    lineHeight: 27,
    fontWeight: '700',
  },
});
