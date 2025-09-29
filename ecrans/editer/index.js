import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  ScrollView, // Importez ScrollView
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"; // Pour les icônes
import { useUserStore } from "../../store";
import { API_URL } from '@env';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { BallIndicator } from "react-native-indicators"; // Importer BallIndicator
import { Picker } from '@react-native-picker/picker'; // Importer Picker
import { Country, State, City } from "country-state-city"; // Importer pour les données de localisation

export function Editer() {
  const { user, token, setUser } = useUserStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [statut, setStatut] = useState('');
  const [langue, setLangue] = useState('');
  const [telephone, setTelephone] = useState('');
  // Supprimé telephonePaiement car il n'était pas dans le code d'origine de Editer
  
  // États pour Région et Ville, avec Picker
  const [regions, setRegions] = useState([]);
  const [region, setRegion] = useState("");
  const [villes, setVilles] = useState([]);
  const [ville, setVille] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigation = useNavigation();

  const userId = user?.id;

  const languesDisponibles = [
    { label: 'Français', value: 'fr' },
    { label: 'Anglais', value: 'en' },
    { label: 'Fulfuldé', value: 'ff' },
  ];

  // Erreurs de validation pour la mise à jour
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!userId || !token) {
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get(`${API_URL}/profil/${userId}/edit`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.data.statut === 200) {
          const userData = response.data.mesinfos;
          setName(userData.nom || '');
          setEmail(userData.email || '');
          setStatut(userData.statut || '');
          setLangue(userData.langue || languesDisponibles[0].value);
          
          // Initialisation des états pour Région, Ville et Téléphone
          // On utilise ici les données de Country-State-City pour correspondre à l'inscription
          setRegion(userData.region || ""); 
          setVille(userData.ville || "");
          setTelephone(String(userData.telephone) || ''); // Correction du type en string

          // Charger les régions si elles ne sont pas encore chargées
          if (regions.length === 0) {
            const states = State.getStatesOfCountry("CM");
            setRegions(states);
          }
          
          // Charger les villes une fois que la région est récupérée de l'API
          if (userData.region) {
            const cities = City.getCitiesOfState("CM", userData.region);
            setVilles(cities);
          }

        } else {
          Alert.alert("Erreur", response.data.message || "Erreur lors du chargement du profil.");
        }
      } catch (error) {
        console.error("Erreur de l'API lors du chargement du profil:", error);
        Alert.alert("Erreur", "Impossible de charger les données du profil.");
      } finally {
        setLoading(false);
      }
    };
    fetchUserProfile();
  }, [userId, token, regions]); // Ajouter `regions` comme dépendance pour s'assurer qu'elles sont chargées

  // Charger les régions du Cameroun au montage si elles ne sont pas déjà chargées
  useEffect(() => {
    if (regions.length === 0) {
      const states = State.getStatesOfCountry("CM");
      setRegions(states);
    }
  }, [regions.length]); // Exécuter seulement si regions.length est 0

  // Charger les villes quand une région est sélectionnée
  useEffect(() => {
    if (region) {
      const cities = City.getCitiesOfState("CM", region);
      setVilles(cities);
      // Si la ville récupérée de l'API ne correspond pas à la région actuelle, la réinitialiser
      if (!cities.some(cityObj => cityObj.name === ville)) {
        setVille("");
      }
    } else {
      setVilles([]); // Vide les villes si aucune région n'est sélectionnée
      setVille("");
    }
  }, [region]);

  const handleSave = async () => {
    if (!userId || !token) {
      Alert.alert("Erreur", "Utilisateur non authentifié.");
      return;
    }

    setSaving(true);

    // Validation des champs avant sauvegarde (similaire à Inscription)
    const newErrors = {};
    if (!region) newErrors.region = "La région est requise";
    if (!ville) newErrors.ville = "La ville est requise";
    if (!telephone) {
      newErrors.phone = "Le numéro de téléphone est requis";
    } else if (telephone.replace(/\D/g, "").length < 9) {
      newErrors.phone = "Le numéro doit contenir au moins 9 chiffres";
    }
    
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSaving(false); // Arrêter le chargement si validation échoue
      return;
    }

    const formData = new FormData();
    formData.append('id', userId);
    formData.append('nom', name); 
    formData.append('region', region); // Envoie le code de la région (ex: 'NW', 'SW')
    formData.append('ville', ville);   // Envoie le nom de la ville
    formData.append('statut', statut); // Non modifiable par l'utilisateur
    formData.append('email', email);   // Non modifiable par l'utilisateur
    formData.append('langue', langue); 
    formData.append('telephone', telephone);

    try {
      const response = await axios.post(`${API_URL}/profil/update`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.statut === 200) { 
        setUser({
          ...user,
          nom: name, 
          region: region,
          ville: ville, // Mettre à jour le store avec les nouvelles valeurs
          langue: langue,
          telephone: telephone,
        });
        Alert.alert("Succès", "Profil mis à jour avec succès !");
        navigation.goBack();
      } else {
        Alert.alert("Erreur", response.data.message || "Échec de la mise à jour du profil.");
      }
    } catch (error) {
      console.error("Erreur de l'API lors de la sauvegarde:", error.response ? error.response.data : error.message);
      Alert.alert("Erreur", "Impossible de sauvegarder les modifications.");
    } finally {
      setSaving(false); // Arrête l'indicateur de chargement
    }
  };

  const selectLangue = () => {
    Alert.alert(
      "Sélectionner une langue",
      "Quelle langue souhaitez-vous utiliser ?",
      languesDisponibles.map((lang) => ({
        text: lang.label,
        onPress: () => {
          setLangue(lang.value);
        },
      })),
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2e7d32" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editer profil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Champ Nom */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nom</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Nom"
          />
        </View>

        {/* Champ Statut (non modifiable) */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Type d'utilisateur</Text>
          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={statut === 'eleveur' ? 'Éleveur' : statut === 'veterinaire' ? 'Vétérinaire' : statut}
            editable={false}
            placeholder="Type d'utilisateur"
          />
        </View>

        {/* Champ Email (non modifiable) */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={email}
            editable={false}
            placeholder="Email"
          />
        </View>

        {/* Champ Langue (Sélecteur) */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Langue</Text>
          <TouchableOpacity onPress={selectLangue} style={[styles.input, styles.pickerButton]}>
            <Text style={styles.pickerButtonText}>
              {languesDisponibles.find(lang => lang.value === langue)?.label || langue || 'Sélectionnez une langue'}
            </Text>
            <Icon name="arrow-drop-down" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Champ Région (avec Picker) */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Région</Text>
          <View style={[styles.input, styles.pickerInputWrapper]}>
            <MaterialCommunityIcons name="map-marker-outline" size={22} color="#666" style={styles.iconInPicker} />
            <Picker
              selectedValue={region}
              onValueChange={(value) => {
                setRegion(value);
                // Réinitialise la ville et les villes disponibles quand la région change
                setVille(""); 
                if (value) { 
                  const cities = City.getCitiesOfState("CM", value);
                  setVilles(cities);
                } else {
                  setVilles([]); // Vide la liste des villes si aucune région n'est sélectionnée
                }
              }}
              style={styles.picker}
              enabled={regions.length > 0} 
            >
              <Picker.Item label="Choisir une région" value="" />
              {regions.map((r) => (
                <Picker.Item key={r.isoCode} label={r.name} value={r.isoCode} />
              ))}
            </Picker>
            <MaterialCommunityIcons name="menu-down" size={22} color="#666" />
          </View>
          {errors.region && <Text style={styles.errorText}>{errors.region}</Text>}
        </View>

        {/* Champ Ville (avec Picker) */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Ville</Text>
          <View style={[styles.input, styles.pickerInputWrapper]}>
            <MaterialCommunityIcons name="city" size={22} color="#666" style={styles.iconInPicker} />
            <Picker
              selectedValue={ville}
              onValueChange={(value) => setVille(value)}
              style={styles.picker}
              enabled={!!region && villes.length > 0} 
            >
              <Picker.Item label="Choisir une ville" value="" />
              {villes.map((v) => (
                <Picker.Item key={v.name} label={v.name} value={v.name} />
              ))}
            </Picker>
            <MaterialCommunityIcons name="menu-down" size={22} color="#666" />
          </View>
          {errors.ville && <Text style={styles.errorText}>{errors.ville}</Text>}
        </View>

        {/* Champ Numéro de téléphone */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Numéro de téléphone</Text>
          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons name="phone-outline" size={22} color="#666" style={styles.icon} />
            <TextInput
              style={styles.textInput} 
              value={telephone}
              onChangeText={setTelephone}
              placeholder="Numéro de téléphone"
              keyboardType="phone-pad"
            />
          </View>
          {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
        </View>

        {/* Bouton Enregistrer */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={saving}>
          {saving ? (
            // Utilisation de BallIndicator au lieu d'ActivityIndicator
            <BallIndicator color="white" size={25} /> 
          ) : (
            <Text style={styles.saveButtonText}>Enregistrer</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop:30,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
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
    fontWeight: '500',
    color: '#000',
    flex: 1,
  },
  // Style pour le contenu du ScrollView
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 50, // Ajout de marge en bas pour ne pas cacher le bouton
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    fontWeight: '500',
  },
  input: { // Style général pour les inputs
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  disabledInput: {
    backgroundColor: '#f5f5f5',
    color: '#999',
  },
  pickerButton: { // Style pour le bouton de sélection de langue (qui ressemble à un input)
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerButtonText: {
    fontSize: 16,
    color: '#000',
  },
  // Styles spécifiques pour les Pickers
  pickerInputWrapper: { // Conteneur pour le Picker (inclut l'icône et le Picker lui-même)
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12, // Légèrement différent pour le Picker
  },
  iconInPicker: { // Icône à l'intérieur du Picker (ex: map-marker, city)
    marginRight: 10,
  },
  picker: {
    flex: 1,
    height: 48, // Ajuster la hauteur pour qu'elle corresponde à l'input
    color: "#000",
    // Les styles pour Picker peuvent varier entre iOS et Android.
    // Pour Android, le style est souvent appliqué à la View parent.
    // Pour iOS, il est appliqué directement au composant Picker.
  },
  // Fin des styles spécifiques pour les Pickers

  // Style pour les TextInput normaux (ex: téléphone)
  inputWrapper: { // Wrapper pour le TextInput téléphone afin d'avoir l'icône et le texte
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
  },
  textInput: { // Style pour le TextInput de téléphone
    flex: 1,
    fontSize: 16,
    color: '#000',
  },

  saveButton: {
    backgroundColor: '#2e7d32',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: { 
    color: "red", 
    fontSize: 12, 
    marginTop: 5, // Ajusté pour mieux espacer
    marginLeft: 5,
  },
});