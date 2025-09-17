import React, { useContext, useReducer, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../constants/themes';
import Header from '../compnents/Header';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CartContext } from '../context/CartContext';
import { RouteName } from '../navigation/RouteName';

const models = ['2022', '2023', '2024', '2025'];
const colors = [
  '#91A1B0',
  '#B11D1D',
  '#1F44A3',
  '#9F632A',
  '#1D752B',
  '#000000',
];

const ProductDetailScreen = () => {
  const { addToCart } = useContext(CartContext);
  const navigation = useNavigation();
  const [selectedModel, setSelectedModel] = useState(null);
  const [selectedColor, setSelectedColor] = useState('null');

  const route = useRoute();
  const item = route.params.item;

  const handleAddToCart = (item) => {
    item.model = selectedModel;
    item.color = selectedColor;
    addToCart(item)
    navigation.navigate(RouteName.CART_SCREEN)

  }
  return (
    <LinearGradient
      colors={[COLORS.onError, COLORS.errorContainer]}
      style={styles.container}
    >
      <View style={styles.headerContainer}>
        <Header />
      </View>
      <Image source={{ uri: item.image }} style={styles.detailImage} />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={[styles.price, styles.title]}>${item.price}</Text>
      </View>

      {/* Model Container */}
      <Text style={[styles.title, styles.modelText]}>Model</Text>

      <View style={styles.modelContainer}>
        {models.map((model, index) => {
          return (
            <TouchableOpacity
              key={index}
              style={styles.modelValueContainer}
              onPress={() => setSelectedModel(model)}
            >
              <Text
                style={[
                  styles.ModelValue,
                  selectedModel === model && styles.activeModel,
                ]}
              >
                {model}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Color Container */}
      <Text style={[styles.title, styles.colorText]}>Colors</Text>
      <View style={styles.colorContainer}>
        {colors.map((color, index) => {
          return (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedColor(color)}
              style={[
                styles.circleBorder,
                selectedColor === color && {
                  borderColor: color,
                  borderWidth: 2,
                },
              ]}
            >
              <View style={[styles.circle, { backgroundColor: color }]}></View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Button Container */}
      <TouchableOpacity
        style={styles.buttonContainer}
        onPress={() => {
          handleAddToCart(item);
        }}
      >
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    padding: 20,
  },
  detailImage: {
    width: '100%',
    height: 340,
    resizeMode: 'stretch',
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 20,
  },
  title: {
    fontSize: 20,
    color: COLORS.primaryContainer,
    fontWeight: '500',
  },
  price: {
    color: COLORS.onSurface,
  },
  modelText: {
    marginHorizontal: 20,
  },
  modelContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
  },
  modelValueContainer: {
    height: 44,
    width: 44,
    backgroundColor: COLORS.onPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    borderRadius: 20,
    marginTop: 3,
  },
  ModelValue: {
    fontSize: 17,
    fontWeight: '600',
  },
  activeModel: {
    color: COLORS.secondary,
  },
  colorText: {
    marginHorizontal: 20,
    marginTop: 10,
  },
  colorContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    height: 36,
    width: 36,
    borderRadius: 18,
  },
  circleBorder: {
    height: 48,
    width: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  buttonContainer: {
    backgroundColor: COLORS.secondary,
    padding: 20,
    margin: 10,
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.onPrimary,
    textAlign: 'center',
  },
});
export default ProductDetailScreen;
