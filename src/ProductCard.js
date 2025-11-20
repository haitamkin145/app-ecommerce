import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const ProductCard = () => {
  return (
    <View style={styles.cardContainer}>
      <Image
        source={{ uri: 'https://cdn.youcan.shop/stores/cbed6f010906d0375053fcb98609ff70/products/eUu0r6eWjGNnRSULi3Y5rq16OEIOn8X06sEwUe8e_lg.jpeg' }}
        style={styles.productImage}
      />
      
      <View style={styles.productContent}>
        <View style={styles.headerRow}>
          <Text style={styles.productTitle}>Baskets Vintage</Text>
          <Text style={styles.productPrice}>89,99 €</Text>
        </View>
        
        <Text style={styles.productDescription}>
          Description, Vintage dînvest componge mèveus
        </Text>
        
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Acheter maintenant</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    margin: 16,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 200,
  },
  productContent: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    flex: 1,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginLeft: 8,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  buyButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  buyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProductCard;