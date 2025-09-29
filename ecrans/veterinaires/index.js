import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  SafeAreaView,
  FlatList,
  Image,
  ActivityIndicator,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { useUserStore } from '../../store';
import { API_URL } from '@env';

export function Veterinaires() {
  const navigation = useNavigation();
  const { token } = useUserStore();
  const [veterinaires, setVeterinaires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVeterinaires = async () => {
      try {
        const response = await axios.get(`${API_URL}/veterinaires`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (response.data.status === 200) {
          // Filtrer les vétérinaires qui ont bien une propriété 'user' pour éviter les erreurs d'affichage
          const filteredData = response.data.veterinaires.filter(vet => vet.user);
          setVeterinaires(filteredData);
        } else {
          // Utilisation d'un message d'erreur plus général pour l'utilisateur
          setError('Impossible de charger la liste des vétérinaires.');
          Alert.alert("Erreur", "Impossible de charger la liste des vétérinaires.");
        }
      } catch (err) {
        // Log détaillé de l'erreur pour le débogage
        console.error("Erreur de l'API:", err.response?.data || err.message);
        // Message d'erreur utilisateur plus amical
        setError("Impossible de se connecter au serveur.");
        Alert.alert("Erreur", "Impossible de se connecter au serveur pour charger les vétérinaires.");
      } finally {
        setLoading(false);
      }
    };
    fetchVeterinaires();
  }, [token]);

  const filteredVeterinaires = veterinaires.filter(vet => {
    // Vérification de l'existence de 'vet.user' avant d'accéder à ses propriétés
    const nom = vet.user?.nom || '';
    const prenom = vet.user?.prenom || '';
    return nom.toLowerCase().includes(searchText.toLowerCase()) || 
           prenom.toLowerCase().includes(searchText.toLowerCase());
  });

  const renderVetCard = ({ item }) => {
    const photoUrl = item.user?.pp ? `${API_URL}/${item.user.pp}` : null;
    const defaultProfileImage = require('../../assets/images/veterinaire.jpeg');
    
    // Si l'utilisateur est manquant, ne pas afficher la carte
    if (!item.user) {
        return null;
    }

    return (
      <View style={styles.vetCard}>
        <View style={styles.vetImageContainer}>
          <Image
            source={photoUrl ? { uri: photoUrl } : defaultProfileImage}
            style={styles.vetImage}
          />
        </View>
        <Text style={styles.vetName}>Dr {item.user.nom} {item.user.prenom}</Text>
        <Text style={styles.vetTitle}>Vétérinaire agréé</Text>
        <Text style={styles.vetExperience}>
            {item.experience} an{item.experience > 1 ? 's' : ''} d'expérience
        </Text>
      <TouchableOpacity
  onPress={() =>
    navigation.navigate("contactvet", { 
      id: item.user.id,
      nom: `${item.user.nom} ${item.user.prenom}`,
      pp: item.user.pp || null
    })
  }
  style={styles.moreButton}
>
  <Text style={styles.moreButtonText}>En savoir plus</Text>
</TouchableOpacity>

      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#00AA5B" />
        <Text style={styles.loadingText}>Chargement des vétérinaires...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Erreur: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => navigation.goBack()}>
            <Text style={styles.retryButtonText}>Retour</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vétérinaires</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher"
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      {/* Veterinarians Grid */}
      <FlatList
        data={filteredVeterinaires}
        keyExtractor={(item) => item.user.id.toString()}
        renderItem={renderVetCard} // Raccourci pour le renderItem
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucun vétérinaire trouvé.</Text>
          </View>
        }
      />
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  backButton: {
    marginRight: 16,
    backgroundColor: "#0a7b46",
    borderRadius: 30,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    flex: 1,
    textAlign: 'center',
    marginRight: 56,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 45,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  listContent: {
    paddingHorizontal: 8,
    paddingVertical: 16, // Utiliser paddingVertical pour un meilleur espacement
  },
  gridRow: {
    flex: 1,
    justifyContent: 'space-around', // Utiliser space-around ou space-between pour l'espacement
    marginBottom: 16,
  },
  vetCard: {
    width: '48%', // Assure que chaque carte prend la bonne largeur
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  vetImageContainer: {
    marginBottom: 12,
  },
  vetImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f0f0f0',
  },
  vetName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 4,
  },
  vetTitle: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 8,
  },
  vetExperience: {
    fontSize: 12,
    color: '#000',
    textAlign: 'center',
    marginBottom: 12,
  },
  moreButton: {
    backgroundColor: 'transparent',
    paddingVertical: 4,
  },
  moreButtonText: {
    fontSize: 12,
    color: '#00AA5B',
    fontWeight: '500',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#0a7b46',
    borderRadius: 5,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});