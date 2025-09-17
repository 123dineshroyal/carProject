import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS, SIZES } from '../constants/themes';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';


const CartCard = ({ item, deleteItemFromCart }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.cartImage} />
      <View style={styles.cardContain}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <View style={styles.circleModelContainer}>
          <View style={[styles.circle, { backgroundColor: item.color }]} />
          <View style={styles.modelCircle}>
            <Text style={styles.model}>{item.model}</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={() => deleteItemFromCart(item)}>
        <MaterialCommunityIcons
          name={'delete'}
          size={22}
          color={COLORS.scrim}
        />
      </TouchableOpacity>
    </View>
  );
};
export default CartCard;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    flexDirection: 'row',
  },
  cartImage: {
    height: 125,
    width: SIZES.width * 0.25,
    resizeMode: 'stretch',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'white',
  },
  cardContain: {
    flex: 1,
    marginHorizontal: 20,
  },
  title: {
    fontSize: 20,
    color: COLORS.primaryContainer,
    fontWeight: '500',
  },
  price: {
    fontSize: 18,
    color: COLORS.onSurface,
    marginVertical: 10,
  },
  circle: {
    height: 40,
    width: 40,
    borderRadius: 20,
  },
  circleModelContainer: {
    flexDirection: 'row',
  },
  modelCircle: {
    backgroundColor: COLORS.onPrimary,
    height: 40,
    width: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15,
  },
  model: {
    fontSize: 16,
    fontWeight: '500',
  },
});
