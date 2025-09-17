import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Fontisto from 'react-native-vector-icons/Fontisto';
import { COLORS } from '../constants/themes';
import Images from '../assests/Images';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { RouteName } from '../navigation/RouteName';

const Header = ({ isCart }) => {
  const navigation = useNavigation();
  return (
    <View>
      <View style={styles.container}>
        <TouchableOpacity style={styles.menuIcon} onPress={() => navigation.navigate(RouteName.HOME_STACK)}>
          {isCart ? (
            <Ionicons
              name={'chevron-back'}
              size={24}
              color={COLORS.secondary}
            />
          ) : (
            <Fontisto
              name={'nav-icon-grid'}
              size={23}
              color={COLORS.secondary}
            />
          )}
        </TouchableOpacity>

        {isCart && <Text style={styles.myCartText}>My Cart</Text>}
        <Image source={Images.dp} style={styles.dpImage} />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuIcon: {
    backgroundColor: COLORS.onPrimary,
    height: 44,
    width: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dpImage: {
    height: 44,
    width: 44,
    borderRadius: 22,
  },
  myCartText: {
    fontSize: 28,
    color: COLORS.onBackground,
  },
});
export default Header;
