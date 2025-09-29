import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  Image,
  ScrollView,
  Share,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const {width} = Dimensions.get('window');

export function Carne()  {
  const handleShare = async () => {
    try {
      const result = await Share.share({
        message: `Fiche vétérinaire - 6589fhkrt5
Genre: goudali, Sexe: male
Âge: 5 mois, Poids: 250 Kg, Taille: 1,70m
Vaccin effectué: aucun
Maladie: rien à signaler
Symptômes: rien à signaler
Prescription: aucune
Calendrier de vermifugation: 03/10/2025
Fait par Dr Patrice Nsongang, le 03/09/2025`,
      });
    } catch (error) {
      console.error('Erreur lors du partage:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Image et navigation */}
        <View style={styles.imageContainer}>
          <Image source={require('../../assets/images/carnet.jpg')}
            style={styles.cowImage}
            resizeMode="cover"
          />
          
          {/* Navigation buttons */}
          <TouchableOpacity style={styles.backButton}>
            <View style={styles.navigationButton}>
              <Icon name="arrow-back" size={20} color="black" />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <View style={styles.navigationButton}>
              <Icon name="share" size={20} color="black" />
            </View>
          </TouchableOpacity>
          
          {/* Image counter */}
          <View style={styles.imageCounter}>
            <Text style={styles.imageCounterText}>1 | 1</Text>
          </View>
        </View>

        {/* Informations principales */}
        <View style={styles.mainInfo}>
          <View style={styles.headerRow}>
            <Text style={styles.animalId}>6589fhkrt5</Text>
            <Text style={styles.date}>03/09/2025</Text>
          </View>
          
          <Text style={styles.genre}>Genre : goudali</Text>
          <Text style={styles.sexe}>Sexe : male</Text>
          
          {/* Badges d'informations */}
          <View style={styles.badgesContainer}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Age : 5 mois</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Poids : 250 Kg</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Taille : 1,70m</Text>
            </View>
          </View>
        </View>

        {/* Informations médicales */}
        <View style={styles.medicalInfo}>
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Vaccin effectué :</Text> aucun
          </Text>
          
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Maladie :</Text> rien à signaler
          </Text>
          
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Symptomes :</Text> rien à signaler
          </Text>
          
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Prescription :</Text> aucune
          </Text>
          
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Calendrier de vermifugation :</Text> 03/10/2025
          </Text>
        </View>

        {/* Note médicale */}
        <View style={styles.noteContainer}>
          <Text style={styles.noteText}>
            L'animal se porte à merveille, aucun problème de santé aux environs. Tachez juste de bien surveiller son alimentation et de lui donner beaucoup d'eau.
          </Text>
        </View>

        {/* Signature */}
        <View style={styles.signatureContainer}>
          <Text style={styles.signatureText}>
            Fait par Dr Patrice Nsongang, le 03/09/2025
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    height: 250,
    backgroundColor: '#f0f0f0',
  },
  cowImage: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 45,
    left: 20,
  },
  shareButton: {
    position: 'absolute',
    top: 45,
    right: 20,
  },
  navigationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  imageCounter: {
    position: 'absolute',
    bottom: 15,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  imageCounterText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  mainInfo: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  animalId: {
    fontSize: 20,
    fontWeight: '600',
    color: 'green',
  },
  date: {
    fontSize: 16,
    color: '#666',
  },
  genre: {
    fontSize: 16,
    color: 'black',
    marginBottom: 5,
  },
  sexe: {
    fontSize: 16,
    color: 'black',
    marginBottom: 20,
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  badge: {
    backgroundColor: '#f8f8f8',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 14,
    color: '#333',
  },
  medicalInfo: {
    padding: 20,
  },
  medicalItem: {
    fontSize: 16,
    color: 'black',
    marginBottom: 15,
    lineHeight: 22,
  },
  medicalLabel: {
    fontWeight: '600',
    color: 'black',
  },
  noteContainer: {
    margin: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  noteText: {
    fontSize: 15,
    color: '#495057',
    lineHeight: 22,
  },
  signatureContainer: {
    padding: 20,
    alignItems: 'center',
  },
  signatureText: {
    fontSize: 15,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});

