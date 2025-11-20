// App.js
import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import ProductsList from './src/components/ProductsList';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ProductsList />
    </SafeAreaView>
  );
}