import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../constants/themes';
import Header from '../compnents/Header';
import CartCard from '../compnents/CartCard';
import { CartContext } from '../context/CartContext';

const CartScreen = () => {
  const { carts, totalPrice, deleteItemFromCart } = useContext(CartContext);
  return (
    <LinearGradient
      colors={[COLORS.onError, COLORS.errorContainer]}
      style={styles.container}
    >
      <View style={styles.headerContainer}>
        <Header isCart={true} />
      </View>

      <FlatList
        data={carts}
        ListHeaderComponent={<></>}
        renderItem={({ item }) => <CartCard item={item} deleteItemFromCart={deleteItemFromCart} />}
        ListFooterComponent={
          <>
            <View style={styles.priceContainer}>
              <View style={styles.priceAndTitle}>
                <Text style={styles.text}>Total :</Text>
                <Text style={styles.text}>${totalPrice}</Text>
              </View>
              <View style={styles.priceAndTitle}>
                <Text style={styles.text}>Shipping :</Text>
                <Text style={styles.text}>$0.0</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.priceAndTitle}>
              <Text style={styles.text}>Grand Total :</Text>
              <Text style={[styles.text, styles.grandTotal]}>
                ${totalPrice}
              </Text>
            </View>
          </>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />

      <TouchableOpacity style={styles.checkoutContainer}>
        <Text style={styles.checkoutText}>Checkout</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};
export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  headerContainer: {
    marginBottom: 20,
  },
  priceContainer: {
    marginTop: 40,
  },
  priceAndTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  text: {
    color: COLORS.onSecondaryContainer,
    fontSize: 18,
  },
  divider: {
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    marginVertical: 10,
  },
  grandTotal: {
    color: COLORS.onBackground,
    fontWeight: '700',
  },
  checkoutContainer: {
    backgroundColor: COLORS.secondary,
    width: '100%',
    marginVertical: 10,
    borderRadius: 10,
  },
  checkoutText: {
    fontSize: 25,
    color: COLORS.onPrimary,
    textAlign: 'center',
    padding: 10,
  },
});
