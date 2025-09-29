import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from '@react-navigation/native';

export function Info() {
  const [age, setAge] = useState('');
  const navigation = useNavigation();
  const [race, setRace] = useState('');
  const [sexe, setSexe] = useState('');
  const [showSexOptions, setShowSexOptions] = useState(false);
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [symptomes, setSymptomes] = useState('');
  const [imageUri, setImageUri] = useState(null);

  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        ]);
        return granted;
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const selectImage = () => {
    Alert.alert(
      'Importer une image',
      'Choisissez une source',
      [
        {
          text: 'Galerie',
          onPress: async () => {
            await requestPermissions();
            launchImageLibrary({ mediaType: 'photo' }, (response) => {
              if (response.assets && response.assets.length > 0) {
                setImageUri(response.assets[0].uri);
              }
            });
          },
        },
        {
          text: 'Caméra',
          onPress: async () => {
            await requestPermissions();
            launchCamera({ mediaType: 'photo' }, (response) => {
              if (response.assets && response.assets.length > 0) {
                setImageUri(response.assets[0].uri);
              }
            });
          },
        },
        { text: 'Annuler', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleSave = () => {
    Alert.alert('Succès', 'Les informations ont été enregistrées.');
  };

  return (
    <View style={styles.flex}>
      {/* En-tête */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
           <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
           </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Info animal</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.inputContainer}>
          <Icon name="calendar" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Entrez l'âge de l'animal"
            placeholderTextColor="#777"
            style={styles.input}
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="paw" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Entrez la race de l'animal"
            placeholderTextColor="#777"
            style={styles.input}
            value={race}
            onChangeText={setRace}
          />
        </View>

        {/* Sexe */}
        <TouchableOpacity
          style={styles.inputContainer}
          onPress={() => setShowSexOptions(!showSexOptions)}
          activeOpacity={0.7}
        >
          <Icon name="gender-male-female" size={20} color="#000" style={styles.icon} />
          <Text style={[styles.input, { color: sexe ? '#000' : '#777' }]}>
            {sexe || "Choisissez son sexe"}
          </Text>
        </TouchableOpacity>

        {showSexOptions && (
          <View style={styles.dropdown}>
            <TouchableOpacity onPress={() => { setSexe('Mâle'); setShowSexOptions(false); }}>
              <Text style={styles.dropdownItem}>Mâle</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { setSexe('Femelle'); setShowSexOptions(false); }}>
              <Text style={styles.dropdownItem}>Femelle</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.inputContainer}>
          <Icon name="scale" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Entrez son poids (kg)"
            placeholderTextColor="#777"
            style={styles.input}
            value={poids}
            onChangeText={setPoids}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="ruler" size={20} color="#000" style={styles.icon} />
          <TextInput
            placeholder="Entrez sa taille (cm)"
            placeholderTextColor="#777"
            style={styles.input}
            value={taille}
            onChangeText={setTaille}
            keyboardType="numeric"
          />
        </View>

        {/* Symptômes */}
        <TextInput
          placeholder="Décrivez les symptômes de l'animal"
          placeholderTextColor="#777"
          style={styles.textarea}
          value={symptomes}
          onChangeText={setSymptomes}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        {/* Upload d’image */}
        <TouchableOpacity onPress={selectImage} style={styles.imageUploadBox}>
          <Text style={styles.imageUploadText}>
            {imageUri ? 'Image sélectionnée ✅' : "Importer l'image de l'animal"}
          </Text>
        </TouchableOpacity>

        {imageUri && (
          <Image source={{ uri: imageUri }} style={styles.imagePreview} />
        )}

        {/* Bouton sauvegarder */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Enregistrer</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#000',
    flex: 1,
    textAlign: 'center',
    marginTop:10,
  },
  container: {
    padding: 20,
    paddingBottom: 60,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    marginBottom: 12,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    height: 50,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#000',
  },
  textarea: {
    height: 100,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    fontSize: 15,
    color: '#000',
    backgroundColor: '#fff',
  },
  dropdown: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },
  dropdownItem: {
    padding: 12,
    fontSize: 15,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  imageUploadBox: {
    borderWidth: 1,
    borderColor: "#0a7b46",
    borderRadius: 6,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  imageUploadText: {
    color: '#007E33',
    fontSize: 14,
    fontWeight: '600',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 15,
  },
  saveButton: {
    backgroundColor: '#007E33',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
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
