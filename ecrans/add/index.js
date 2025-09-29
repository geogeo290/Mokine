import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  TextInput,
} from 'react-native'
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
export function Add()  {
  const [collierNumber, setCollierNumber] = useState('');
  const [selectedType, setSelectedType] = useState('nouveau'); // 'nouveau' ou 'ancien'
  const navigation = useNavigation();
  

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                      >
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
                      </TouchableOpacity>
        
        
        <Text style={styles.headerTitle}>Ajouter animal</Text>
        
        {/* Espace vide pour maintenir le titre centré */}
        <View style={styles.headerSpacer} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Input Field */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="5573hhhfeh88"
            value={collierNumber}
            onChangeText={setCollierNumber}
            placeholderTextColor="#CCCCCC"
          />
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity 
            style={[
              styles.button, 
              styles.nouveauButton,
              selectedType === 'nouveau' && styles.selectedButton
            ]}
            onPress={() => navigation.navigate('info')} 
          >
            <Text style={[
              styles.buttonText, 
              styles.nouveauButtonText,
              selectedType === 'nouveau' && styles.selectedButtonText
            ]}>
              Nouveau
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.button, 
              styles.ancienButton,
              selectedType === 'ancien' && styles.selectedAncienButton
            ]}
            onPress={() => setSelectedType('ancien')}
          >
            <Text style={[
              styles.buttonText, 
              styles.ancienButtonText,
              selectedType === 'ancien' && styles.selectedAncienButtonText
            ]}>
              Ancien
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
  },
  backIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#0a7b46",
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 20,
  },
  headerSpacer: {
    width: 40,
    height: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  inputContainer: {
    borderWidth: 2,
    width: '100%',
    height:70,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginBottom: 40,
  },
  textInput: {
    fontSize: 16,
    color: '#CCCCCC',
    fontWeight: '400',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  nouveauButton: {
    backgroundColor: "#0a7b46",
    borderColor: "#0a7b46",
  },
  ancienButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#CCCCCC',
  },
  selectedButton: {
    backgroundColor: "#0a7b46",
    borderColor: "#0a7b46",
  },
  selectedAncienButton: {
    backgroundColor: "#0a7b46",
    borderColor: "#0a7b46",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  nouveauButtonText: {
    color: '#FFFFFF',
  },
  ancienButtonText: {
    color: '#666666',
  },
  selectedButtonText: {
    color: '#FFFFFF',
  },
  selectedAncienButtonText: {
    color: '#FFFFFF',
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

