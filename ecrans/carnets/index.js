import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Image,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export function Carnets()  {
  const [searchText, setSearchText] = useState('');
  const navigation = useNavigation('')

  // Données des animaux
  const animalsData = [
    {
      id: 1,
      image: require('../../assets/images/boeufs.jpg'), // Remplacez par votre image
      animalNumber: 'Animal n°45YTTJ678',
    },
    {
      id: 2,
      image: require('../../assets/images/boeufs.jpg'), // Remplacez par votre image
      animalNumber: 'Animal n°45YTTJ678',
    },
    {
      id: 3,
      image: require('../../assets/images/boeufs.jpg'), // Remplacez par votre image
      animalNumber: 'Animal n°45YTTJ678',
    },
    {
      id: 4,
      image: require('../../assets/images/boeufs.jpg'), // Remplacez par votre image
      animalNumber: 'Animal n°45YTTJ678',
    },
  ];

  const renderAnimalCard = ({ item }) => (
    <View style={styles.cardContainer}>
      <Image source={item.image} style={styles.animalImage} />
      <View style={styles.cardContent}>
        <Text style={styles.animalNumber}>{item.animalNumber}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('mescarnets')}  style={styles.consultButton}>
          <Text style={styles.consultButtonText}>Consulter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mes carnets</Text>
      </View>

      <View style={styles.content}>
        {/* Barre de recherche */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color="#ccc" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher"
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor="#ccc"
          />
          <TouchableOpacity style={styles.filterButton}>
            <Icon name="tune" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Liste des animaux */}
        <FlatList
          data={animalsData}
          renderItem={renderAnimalCard}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: {
    backgroundColor: '#2e7d32',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 16,
    marginBottom: 20,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    minHeight: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    paddingVertical: 4,
  },
  filterButton: {
    padding: 4,
  },
  listContainer: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    width: '48%',
    overflow: 'hidden',
  },
  animalImage: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  cardContent: {
    padding: 12,
    alignItems: 'center',
  },
  animalNumber: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  consultButton: {
    backgroundColor: 'transparent',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  consultButtonText: {
    color: '#2e7d32',
    fontSize: 14,
    fontWeight: '500',
  },
});
