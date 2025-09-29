import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const LogoApp = require('../../assets/images/blanc.png'); 

const { height } = Dimensions.get('window');

export function Langue() {
  const navigation = useNavigation();
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const handleLanguageSelect = (langue) => {
    setSelectedLanguage(langue);
    navigation.navigate("onboarding1", { langue });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a7b46" /> 

      <View style={styles.logoSection}>
        <Image 
          source={LogoApp} 
          style={styles.logo}
          resizeMode="contain"
          tintColor='#fff' 
        />
      </View>

      <View style={styles.languageCard}>
        <Text style={styles.title}>Choix de la langue</Text>
        <Text style={styles.subtitle}>
          Pour continuer, vous devez choisir votre langue d'utilisation de
          l'application
        </Text>

        {/* Français */}
        <TouchableOpacity
          style={styles.languageButton}
          onPress={() => handleLanguageSelect("francais")}
        >
          <Image
            source={{ uri: "https://flagcdn.com/w20/fr.png" }}
            style={styles.flag}
          />
          <Text style={styles.languageText}>Français</Text>
        </TouchableOpacity>

        {/* Anglais */}
        <TouchableOpacity
          style={styles.languageButton}
          onPress={() => handleLanguageSelect("anglais")}
        >
          <Image
            source={{ uri: "https://flagcdn.com/w20/gb.png" }}
            style={styles.flag}
          />
          <Text style={styles.languageText}>English</Text>
        </TouchableOpacity>

        {/* Fulfuldé */}
        <TouchableOpacity
          style={styles.languageButton}
          onPress={() => handleLanguageSelect("fulfulde")}
        >
          <Image
            source={{ uri: "https://flagcdn.com/w20/cm.png" }}
            style={styles.flag}
          />
          <Text style={styles.languageText}>Fulfuldé</Text>
        </TouchableOpacity>

        {/* Pidgin */}
        <TouchableOpacity
          style={styles.languageButton}
          onPress={() => handleLanguageSelect("pidgin")}
        >
          <Image
            source={{ uri: "https://flagcdn.com/w20/ng.png" }} // Nigeria flag 🇳🇬
            style={styles.flag}
          />
          <Text style={styles.languageText}>Pidgin</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a7b46",
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSection: {
    position: 'absolute', 
    top: height * 0.1,
    alignItems: 'center',
  },
  logo: {
    width: 150, 
    height: 150,
  },
  languageCard: {
    backgroundColor: '#fff',
    width: '90%', 
    padding: 25,
    borderRadius: 20, 
    alignItems: 'center',
    justifyContent: 'center', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
    marginTop:70,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#000",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
  },
  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 15,
    width: "100%",
  },
  flag: {
    width: 35,
    height: 25, 
    marginRight: 15,
    borderRadius: 4, 
    borderWidth: 0.5,
    borderColor: '#ddd',
  },
  languageText: {
    fontSize: 18,
    color: "#000",
    fontWeight: '500',
  },
});
