// src/components/ProductsList.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  TouchableOpacity,
  Alert,
  Modal
} from 'react-native';
import ProductCard from './ProductCard';
import CartScreen from './CartScreen';
import { productsData } from '../data/productsData';

const ProductsList = () => {
  const [products, setProducts] = useState(productsData);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Ajouter au panier
  const handleAddToCart = (productId) => {
    const productToAdd = products.find(product => product.id === productId);
    
    if (productToAdd && !cartItems.find(item => item.id === productId)) {
      setCartItems(prev => [...prev, productToAdd]);
      setProducts(prevProducts => 
        prevProducts.map(product =>
          product.id === productId 
            ? { ...product, inCart: true }
            : product
        )
      );
      
      Alert.alert(
        "Produit ajouté !",
        `${productToAdd.title} a été ajouté au panier`,
        [{ text: "OK" }]
      );
    }
  };

  // Retirer du panier
  const handleRemoveFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
    setProducts(prevProducts => 
      prevProducts.map(product =>
        product.id === productId 
          ? { ...product, inCart: false }
          : product
      )
    );
  };

  // Basculer favori
  const handleToggleFavorite = (productId) => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === productId
          ? { ...product, isFavorite: !product.isFavorite }
          : product
      )
    );
  };

  // Appuyer sur un produit
  const handleProductPress = (product) => {
    Alert.alert(
      "Détails Produit",
      `${product.title}\n\n${product.description}\n\nPrix: ${product.price.toFixed(2)} €`,
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: product.inCart ? "Retirer du panier" : "Ajouter au panier", 
          onPress: () => {
            if (product.inCart) {
              handleRemoveFromCart(product.id);
            } else {
              handleAddToCart(product.id);
            }
          }
        }
      ]
    );
  };

  // Finaliser la commande
  const handleCheckout = (items, total) => {
    Alert.alert(
      "🎉 Commande Validée !",
      `Votre commande de ${items.length} produit(s) pour ${total} € a été enregistrée.\n\nVous recevrez un email de confirmation.`,
      [
        { 
          text: "Super !", 
          onPress: () => {
            // Vider le panier après commande
            items.forEach(item => handleRemoveFromCart(item.id));
            setShowCart(false);
          }
        }
      ]
    );
  };

  // Ouvrir/fermer le panier
  const toggleCart = () => {
    setShowCart(!showCart);
  };

  // Rendu d'un item de la liste
  const renderProductItem = ({ item }) => (
    <ProductCard
      product={item}
      onAddToCart={handleAddToCart}
      onToggleFavorite={handleToggleFavorite}
      onPress={handleProductPress}
    />
  );

  // Header de la liste
  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>🎯 Produits Phares</Text>
      <TouchableOpacity 
        style={[
          styles.cartBadge,
          cartItems.length > 0 && styles.cartBadgeActive
        ]}
        onPress={toggleCart}
      >
        <Text style={styles.cartText}>
          🛒 Panier: {cartItems.length}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Liste des produits */}
      <FlatList
        data={products}
        renderItem={renderProductItem}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />

      {/* Modal Panier */}
      <Modal
        visible={showCart}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <CartScreen
          cartItems={cartItems}
          onRemoveFromCart={handleRemoveFromCart}
          onClose={toggleCart}
          onCheckout={handleCheckout}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingHorizontal: 8,
    paddingBottom: 16,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  cartBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cartBadgeActive: {
    backgroundColor: '#FF3B30',
  },
  cartText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ProductsList;