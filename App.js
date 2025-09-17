import React from 'react';
import { CartContext, CartProvider } from './src/context/CartContext';
import Navigator from './src/navigation'





const App = () => {
  return (
    <CartProvider>
      <Navigator />
    </CartProvider>
  );
};



export default App;
