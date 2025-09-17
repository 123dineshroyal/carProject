import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Images from '../assests/Images';
import { COLORS, SIZES } from '../constants/themes';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { RouteName } from '../navigation/RouteName';

const ProductCard = ({ item, handelLiked }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate(RouteName.PRODUCT_DETAILS_SCREEN, { item })}
    >
      <Image source={{ uri: item.image }} style={styles.carStyle} />
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>
      <TouchableOpacity
        style={styles.likeContainer}
        onPress={() => {
          handelLiked(item);
        }}
      >
        {item?.isLiked ? (
          <FontAwesome name={'heart'} size={20} color={COLORS.secondary} />
        ) : (
          <FontAwesome name={'heart-o'} size={20} color={COLORS.secondary} />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
export default ProductCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    marginTop: 20,
    //backgroundColor:COLORS.onPrimary
  },
  carStyle: {
    height: 256,
    borderRadius: 20,
    width: SIZES.width * 0.43,
    marginVertical: 10,
    marginLeft: 10,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 18,
    color: COLORS.primaryContainer,
    fontWeight: '600',
  },
  price: {
    fontSize: 18,
    color: COLORS.onPrimaryContainer,
    fontWeight: '600',
  },
  content: {
    paddingLeft: 15,
  },
  likeContainer: {
    height: 34,
    width: 34,
    backgroundColor: COLORS.onPrimary,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 20,
    right: 20,
  },
});
