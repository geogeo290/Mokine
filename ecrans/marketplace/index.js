import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions, // Import de Dimensions pour un meilleur contrôle
  StatusBar,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"; // Pour les icônes
import { useNavigation } from "@react-navigation/native";

// Utilisation de Dimensions pour calculer les tailles relatives
const { width } = Dimensions.get('window');
const cardMargin = 10;
const cardWidth = (width - (cardMargin * 3)) / 2; // (Largeur de l'écran - Marges totales) / 2

export function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("Boeufs");
  const navigation = useNavigation();

  const categories = ["Boeufs", "Vaches", "Veaux", "Chiens"];

  const products = [
    {
      id: "1",
      title: "Boeuf goudali",
      price: "500 000 F CFA",
      location: "Extreme-nord Cameroun",
      image: require("../../assets/images/boeufs.jpg"), // Vérifiez ce chemin
    },
    {
      id: "2",
      title: "Boeuf goudali",
      price: "500 000 F CFA",
      location: "Extreme-nord Cameroun",
      image: require("../../assets/images/boeufs.jpg"),
    },
    {
      id: "3",
      title: "Boeuf goudali",
      price: "500 000 F CFA",
      location: "Extreme-nord Cameroun",
      image: require("../../assets/images/boeufs.jpg"),
    },
    {
      id: "4",
      title: "Boeuf goudali",
      price: "500 000 F CFA",
      location: "Extreme-nord Cameroun",
      image: require("../../assets/images/boeufs.jpg"),
    },
    {
      id: "5",
      title: "Boeuf goudali",
      price: "500 000 F CFA",
      location: "Extreme-nord Cameroun",
      image: require("../../assets/images/boeufs.jpg"),
    },
    {
      id: "6",
      title: "Boeuf goudali",
      price: "500 000 F CFA",
      location: "Extreme-nord Cameroun",
      image: require("../../assets/images/boeufs.jpg"),
    },
    {
      id: "7",
      title: "Boeuf goudali",
      price: "500 000 F CFA",
      location: "Extreme-nord Cameroun",
      image: require("../../assets/images/boeufs.jpg"),
    },
    {
      id: "8",
      title: "Boeuf goudali",
      price: "500 000 F CFA",
      location: "Extreme-nord Cameroun",
      image: require("../../assets/images/boeufs.jpg"),
    },
  ];

  const renderProduct = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.cardPrice}>{item.price}</Text>
        <Text style={styles.cardLocation} numberOfLines={1}>{item.location}</Text>
        <View style={styles.cardFooter}>
          <AntDesign name="hearto" size={20} color="black" />
          <TouchableOpacity style={styles.arrowButton}>
            <Ionicons name="arrow-forward" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {/* Header */}
      <View style={styles.header}>
         <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
        <Text style={styles.headerTitle}>Mokine Market</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#777" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher"
          placeholderTextColor="#999"
        />
      </View>

      {/* Categories */}
      <View style={styles.categoryContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item: cat }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                activeCategory === cat && styles.categoryButtonActive,
              ]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === cat && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.categoryListContent}
        />
      </View>

      {/* Products Grid */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.productListContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#fff", 
    paddingTop: StatusBar.currentHeight, // Adaptation à la barre de statut
  },
  
  // --- Header ---
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#000',
    flex: 1,
    textAlign: 'center',
    marginTop:10,
  },

  // --- Search ---
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    marginHorizontal: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  searchIcon: { 
    marginLeft: 12, // Ajout d'un petit espacement
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    fontSize: 16, // Augmentation de la taille de la police pour la lisibilité
    color: "#000",
  },

  // --- Categories (FlatList Horizontal) ---
  categoryContainer: {
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  categoryListContent: {
    // Permet le défilement horizontal sans couper le contenu
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 10, // Espace entre les boutons
    minWidth: 80, // S'assure que les boutons ne sont pas trop petits
    alignItems: 'center',
  },
  categoryButtonActive: {
    backgroundColor: "#0a7b46", // Couleur verte
    borderColor: "#0a7b46",
  },
  categoryText: { color: "#000", fontSize: 14, fontWeight: "500" },
  categoryTextActive: { color: "#fff" },

  // --- Products Grid ---
  productListContent: { 
    paddingHorizontal: cardMargin / 2, // Réduit le padding pour utiliser la marge des cartes
    paddingBottom: 40, 
  },
  row: {
    justifyContent: "flex-start", // Permet aux cartes de s'aligner à gauche
    marginBottom: 0, // La marge est gérée dans le style de la carte
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    width: cardWidth, // Largeur calculée dynamiquement
    marginLeft: cardMargin / 2,
    marginRight: cardMargin / 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: 100,
    resizeMode: "cover",
  },
  cardContent: {
    padding: 8,
    // Plus besoin de flex: 1 si la hauteur n'est pas fixe
  },
  cardTitle: { 
    fontSize: 14, 
    fontWeight: "bold", 
    color: "#000",
    marginBottom: 2,
  },
  cardPrice: { 
    fontSize: 13, 
    fontWeight: "600", 
    color: "#0a7b46", // Rendu vert pour le prix
  },
  cardLocation: { 
    fontSize: 11, 
    color: "#777", 
    marginBottom: 6,
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5,
  },
  arrowButton: {
    backgroundColor: "#0a7b46", // Couleur verte
    borderRadius: 20,
    padding: 5,
  },
    backButton: {
    backgroundColor: "#0a7b46",
    borderRadius: 30,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    marginRight: 16,
  },
});