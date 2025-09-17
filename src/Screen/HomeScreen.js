import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../constants/themes';
import Header from '../compnents/Header';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Category from '../compnents/Category';
import ProductCard from '../compnents/ProductCard';
import data from '../data/data.json';

const categoryData = ['Trending Now', 'All', 'New', 'Mens', 'Womens'];

const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('Trending Now');

  const handelLiked = item => {
    const newProducts = product.map(prod => {
      if (prod.id === item.id) {
        return {
          ...prod,
          isLiked: !isLiked,
        };
      }
      return prod;
    });
    setProduct(newProducts);
    setIsLiked(!isLiked);
  };

  const [product, setProduct] = useState(data.product);

  const [isLiked, setIsLiked] = useState(false);
  return (
    <LinearGradient
      colors={[COLORS.onError, COLORS.errorContainer]}
      style={styles.container}
    >
      <Header />
      <FlatList
        numColumns={2}
        ListHeaderComponent={
          <>
            {/* Match Text */}
            <Text style={styles.matchText}>Match Your Style</Text>
            {/* Input Container */}
            <View style={styles.inputContainer}>
              <View style={styles.searchIcon}>
                <Fontisto
                  name={'search'}
                  size={26}
                  color={COLORS.outlineVariant}
                />
              </View>
              <TextInput
                style={styles.textInput}
                placeholder="Search"
                placeholderTextColor={COLORS.outlineVariant}
              />
            </View>
            {/* Category Section */}
            <FlatList
              data={categoryData}
              renderItem={({ item }) => (
                <Category
                  item={item}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />
              )}
              horizontal
              keyExtractor={item => item}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
            />
          </>
        }
        data={product}
        renderItem={({ item, index }) => (
          <ProductCard item={item} handelLiked={handelLiked} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  container: {
    //flex: 1,
    padding: 20,
  },
  matchText: {
    fontSize: 28,
    color: COLORS.onTertiaryContainer,
    marginTop: 25,
  },
  inputContainer: {
    backgroundColor: COLORS.onSecondary,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 20,
  },
  searchIcon: {
    marginHorizontal: 15,
  },
  textInput: {
    flex: 1,
    fontSize: 20,
  },
});

export default HomeScreen;
