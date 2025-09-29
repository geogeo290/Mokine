// screens/veterinaire/AccueilVeterinaire.js
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useUserStore } from '../../store';

const { width } = Dimensions.get('window');

export function Accueilvet({ navigation }) {
  const user = useUserStore((state) => state.user);

  // Données du dashboard
  const statsCards = [
    { id: 1, value: '178', label: 'animaux suivis', color: '#FFF3E0', icon: '🏆' },
    { id: 2, value: '50', label: 'cas urgent', color: '#FFEBEE', icon: '🚨' },
    { id: 3, value: '40', label: 'En traitement', color: '#FFF9C4', icon: '💊' },
    { id: 4, value: '05', label: 'Rendez-vous du jour', color: '#E8EAF6', icon: '📅' },
  ];

  const rendezVous = [
    { id: 1, nom: 'Abouba', ville: 'Maroua', date: '23/09/2025', heure: '10h30' },
    { id: 2, nom: 'Hama', ville: 'Maroua', date: '23/09/2025', heure: '11h10' },
    { id: 3, nom: 'Moussa', ville: 'Maroua', date: '23/09/2025', heure: '11h50' },
    { id: 4, nom: 'Ibrahim', ville: 'Maroua', date: '23/09/2025', heure: '12h30' },
  ];

  const produits = [
    { 
      id: 1, 
      nom: 'vermifuge', 
      prix: '20.000 F CFA', 
      rating: 4.5,
      image: require('../../assets/images/veterinaire.jpeg')
    },
    { 
      id: 2, 
      nom: 'vermifuge', 
      prix: '15.000 F CFA', 
      rating: 4.0,
      image: require('../../assets/images/veterinaire.jpeg')
    },
  ];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={{ color: i <= rating ? '#FFD700' : '#DDD' }}>★</Text>
      );
    }
    return stars;
  };

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.container}>
        
        {/* HEADER - Gardé tel quel */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <TouchableOpacity onPress={() => navigation.navigate('profil')}>
              <Image
                source={require('../../assets/images/veterinaire.jpeg')}
                style={styles.profileImage}
              />
            </TouchableOpacity>
            <View>
              <Text style={styles.greeting}>Bonjour</Text>
              <Text style={styles.userName}>Dr {user?.nom}</Text>
            </View>
          </View>

          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.notificationButton} onPress={() => navigation.navigate('notifications')}>
              <MaterialIcons name="notifications" size={26} color="#000" />
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* DASHBOARD CONTENT */}
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollContent}>

          {/* Stats Cards */}
          <View style={styles.statsWrapper}>
            <View style={styles.statsRow}>
              {statsCards.slice(0, 2).map((stat) => (
                <View key={stat.id} style={[styles.statCard, { backgroundColor: stat.color }]}>
                  <Text style={styles.statIcon}>{stat.icon}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
            <View style={styles.statsRow}>
              {statsCards.slice(2, 4).map((stat) => (
                <View key={stat.id} style={[styles.statCard, { backgroundColor: stat.color }]}>
                  <Text style={styles.statIcon}>{stat.icon}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Maladies Chart */}
          

          {/* Rendez-vous du jour */}
          <View style={styles.appointmentsCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Rendez-vous du jour</Text>
              <TouchableOpacity style={styles.addButton}>
                <MaterialIcons name="add" size={16} color="#fff" />
                <Text style={styles.addButtonText}>Ajouter rendez-vous</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.tableHeader}>
              <Text style={styles.tableHeaderText}>Nom éleveur</Text>
              <Text style={styles.tableHeaderText}>Ville</Text>
              <Text style={styles.tableHeaderText}>Jour</Text>
              <Text style={styles.tableHeaderText}>Heure</Text>
            </View>

            {rendezVous.map((rv) => (
              <View key={rv.id} style={styles.tableRow}>
                <View style={styles.userInfo}>
                  <Image
                    source={require('../../assets/images/veterinaire.jpeg')}
                    style={styles.userAvatar}
                  />
                  <Text style={styles.tableText}>{rv.nom}</Text>
                </View>
                <Text style={styles.tableText}>{rv.ville}</Text>
                <Text style={styles.tableText}>{rv.date}</Text>
                <Text style={styles.tableText}>{rv.heure}</Text>
              </View>
            ))}
          </View>
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Analyse : maladies les plus fréquentes</Text>
            <View style={styles.barChart}>
              <View style={styles.barGroup}>
                <View style={[styles.bar, { height: 60, backgroundColor: '#2196F3' }]} />
                <View style={[styles.bar, { height: 40, backgroundColor: '#F44336' }]} />
                <View style={[styles.bar, { height: 35, backgroundColor: '#4CAF50' }]} />
                <View style={[styles.bar, { height: 25, backgroundColor: '#FF9800' }]} />
              </View>
              <View style={styles.barGroup}>
                <View style={[styles.bar, { height: 50, backgroundColor: '#2196F3' }]} />
                <View style={[styles.bar, { height: 45, backgroundColor: '#F44336' }]} />
                <View style={[styles.bar, { height: 20, backgroundColor: '#4CAF50' }]} />
                <View style={[styles.bar, { height: 15, backgroundColor: '#FF9800' }]} />
              </View>
              <View style={styles.barGroup}>
                <View style={[styles.bar, { height: 30, backgroundColor: '#2196F3' }]} />
                <View style={[styles.bar, { height: 35, backgroundColor: '#F44336' }]} />
                <View style={[styles.bar, { height: 10, backgroundColor: '#4CAF50' }]} />
                <View style={[styles.bar, { height: 8, backgroundColor: '#FF9800' }]} />
              </View>
              <View style={styles.barGroup}>
                <View style={[styles.bar, { height: 25, backgroundColor: '#2196F3' }]} />
                <View style={[styles.bar, { height: 15, backgroundColor: '#F44336' }]} />
                <View style={[styles.bar, { height: 12, backgroundColor: '#4CAF50' }]} />
                <View style={[styles.bar, { height: 10, backgroundColor: '#FF9800' }]} />
              </View>
            </View>
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#2196F3' }]} />
                <Text style={styles.legendText}>Fièvre aphteuse</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#F44336' }]} />
                <Text style={styles.legendText}>Parasites intestinaux</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#4CAF50' }]} />
                <Text style={styles.legendText}>Brucellose</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#FF9800' }]} />
                <Text style={styles.legendText}>Blessures</Text>
              </View>
            </View>
          </View>

          {/* Produits les plus vendus */}
          <View style={styles.productsCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Produits les plus vendus</Text>
              <MaterialIcons name="more-horiz" size={24} color="#666" />
            </View>

            {produits.map((produit) => (
              <View key={produit.id} style={styles.productItem}>
                <Image source={produit.image} style={styles.productImage} />
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{produit.nom}</Text>
                  <View style={styles.productRating}>
                    {renderStars(produit.rating)}
                  </View>
                  <Text style={styles.productPrice}>{produit.prix}</Text>
                </View>
              </View>
            ))}
          </View>

        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },

  // Header styles (gardés identiques)
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  profileSection: { flexDirection: 'row', alignItems: 'center' },
  profileImage: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  greeting: { fontSize: 16, color: '#666' },
  userName: { fontSize: 18, fontWeight: '600', color: '#000' },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  notificationButton: { position: 'relative', marginRight: 15 },
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#F44336',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },

  // Dashboard styles
  scrollContent: { flex: 1 },
  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  dashboardTitle: { fontSize: 24, fontWeight: '600', color: '#333' },
  dashboardDate: { fontSize: 14, color: '#666' },

  // Stats cards avec joli cadre
  statsWrapper: {
    paddingHorizontal: 15,
    marginBottom: 20,
    marginTop: 20,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  statIcon: { fontSize: 28, marginBottom: 10 },
  statValue: { fontSize: 26, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  statLabel: { fontSize: 13, color: '#666', textAlign: 'center', lineHeight: 18 },

  // Charts
  chartCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    minHeight: 200,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  chartTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 15 },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 80,
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  barGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  bar: {
    width: 8,
    marginHorizontal: 1,
    borderRadius: 2,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
    width: '48%',
  },
  legendColor: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: { fontSize: 11, color: '#666' },

  // Bottom sections (séparées)
  appointmentsCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  productsCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  addButtonText: { color: '#fff', fontSize: 12, marginLeft: 4 },

  // Table styles
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
    marginBottom: 8,
  },
  tableHeaderText: { 
    flex: 1, 
    fontSize: 12, 
    fontWeight: '600', 
    color: '#666',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f0f0f0',
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  userAvatar: { width: 24, height: 24, borderRadius: 12, marginRight: 6 },
  tableText: { 
    flex: 1, 
    fontSize: 12, 
    color: '#333',
    textAlign: 'center',
  },

  // Products
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  productImage: { width: 40, height: 40, borderRadius: 8, marginRight: 10 },
  productInfo: { flex: 1 },
  productName: { fontSize: 14, fontWeight: '500', color: '#333', marginBottom: 4 },
  productRating: { flexDirection: 'row', marginBottom: 4 },
  productPrice: { fontSize: 14, fontWeight: '600', color: '#4CAF50' },
});