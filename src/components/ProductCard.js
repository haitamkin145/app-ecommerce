// src/components/ProductCard.js
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const ProductCard = ({ product, onAddToCart, onToggleFavorite, onPress }) => {
  const handleBuyPress = () => {
    if (product.inCart) {
      // Si déjà dans le panier, demande de retirer
      Alert.alert(
        "Retirer du panier",
        `Voulez-vous retirer ${product.title} du panier ?`,
        [
          { text: "Annuler", style: "cancel" },
          { 
            text: "Retirer", 
            onPress: () => {
              onAddToCart(product.id); // Cette fonction gère maintenant l'ajout ET la suppression
            }
          }
        ]
      );
    } else {
      onAddToCart(product.id);
      Alert.alert(
        "Produit ajouté !",
        `${product.title} a été ajouté au panier`,
        [{ text: "OK" }]
      );
    }
  };

  const handleFavoritePress = () => {
    onToggleFavorite(product.id);
  };

  return (
    <TouchableOpacity 
      style={styles.cardContainer}
      onPress={() => onPress(product)}
      activeOpacity={0.9}
    >
      {/* Image et bouton favori */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
        />
        <TouchableOpacity 
          style={[
            styles.favoriteButton,
            product.isFavorite && styles.favoriteButtonActive
          ]}
          onPress={handleFavoritePress}
        >
          <Text style={styles.favoriteIcon}>
            {product.isFavorite ? '❤️' : '🤍'}
          </Text>
        </TouchableOpacity>
      </View>
      
      {/* Contenu */}
      <View style={styles.productContent}>
        {/* Titre et prix */}
        <View style={styles.headerRow}>
          <Text style={styles.productTitle} numberOfLines={1}>
            {product.title}
          </Text>
          <Text style={styles.productPrice}>
            {product.price.toFixed(2)} €
          </Text>
        </View>
        
        {/* Description */}
        <Text style={styles.productDescription} numberOfLines={2}>
          {product.description}
        </Text>
        
        {/* Bouton Acheter */}
        <View style={styles.actionsRow}>
          <TouchableOpacity 
            style={[
              styles.buyButton,
              product.inCart && styles.buyButtonDisabled
            ]}
            onPress={handleBuyPress}
          >
            <Text style={styles.buyButtonText}>
              {product.inCart ? 'Dans le panier ✓' : 'Acheter maintenant'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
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
    margin: 8,
    overflow: 'hidden',
    flex: 1,
    maxWidth: '48%', // Pour 2 colonnes
  },
  imageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: 150,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  favoriteButtonActive: {
    backgroundColor: '#FFF0F0',
  },
  favoriteIcon: {
    fontSize: 16,
  },
  productContent: {
    padding: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    flex: 1,
    marginRight: 8,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  productDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
    lineHeight: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  buyButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
  },
  buyButtonDisabled: {
    backgroundColor: '#34C759',
  },
  buyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ProductCard;