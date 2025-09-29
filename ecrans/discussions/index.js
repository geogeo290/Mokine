import { useNavigation, useIsFocused } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import axios from 'axios';
import { API_URL } from '@env';
import { useUserStore } from '../../store';

export function Discussions() {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const { token, user } = useUserStore();
  console.log(token)
  const [discussions, setDiscussions] = useState([]);

  // 🔄 Charger les discussions depuis le backend
  const fetchDiscussions = async () => {
    try {
      const response = await axios.get(`${API_URL}/chat/mes-discussions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log(response.data);

      if (response.data.statut==200) {
        setDiscussions(response.data.discussions);
      } else {
        setDiscussions([]);
      }
    } catch (error) {
      console.error(error.response?.data || error.message);
      Alert.alert("Erreur", "Impossible de charger vos discussions.");
      setDiscussions([]);
    }
  };

  useEffect(() => {
    if (isFocused) fetchDiscussions();
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
         <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
              </TouchableOpacity>
        <Text style={styles.headerTitle}>Discussions</Text>
        <TouchableOpacity onPress={()=>navigation.navigate('veterinaires')} style={styles.addButton}>
          <View style={styles.addButtonCircle}>
            <Text style={styles.addButtonText}>+</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Rechercher"
            placeholderTextColor="#999"
          />
        </View>
      </View>

      {/* Discussion List */}
      <ScrollView style={styles.discussionsList}>
        {discussions.map((item) => {
          const interlocuteur = item.interlocuteur;
          const lastMessage = item.dernierMessage || '';
          const lastMessageTime = item.dateDernierMessage || '';
          const unreadCount = user.id < interlocuteur.id ? item.nonlupetit : item.nonlugrand;

          return (
            <TouchableOpacity
              key={item.discussion_id}
              style={styles.discussionItem}
              onPress={() =>
                navigation.navigate("message", {
                  discussionId: item.discussion_id,
                  recipientData: {
                    id: interlocuteur.id,
                    nom: interlocuteur.nom,
                    pp: interlocuteur.pp || null
                  }
                })
              }
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {interlocuteur.nom[0]}
                </Text>
              </View>
              <View style={styles.discussionContent}>
                <Text style={styles.discussionName}>{interlocuteur.nom}</Text>
                <Text style={styles.discussionMessage}>{lastMessage}</Text>
              </View>
              <View style={styles.discussionMeta}>
                <Text style={styles.discussionTime}>{lastMessageTime}</Text>
                {unreadCount > 0 && (
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>{unreadCount}</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    marginTop:30,
    shadowOpacity: 0.1,
    shadowRadius: 2,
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
  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#000',
    flex: 1,
    textAlign: 'center',
    marginTop:10,
  },
  addButton: {
    marginLeft: 16,
  },
  addButtonCircle: {
    width: 40,
    height: 40,
    borderRadius: 35,
     backgroundColor: "#0a7b46",
    alignItems: 'center',
    justifyContent: 'center',
    marginTop:10,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 30,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 45,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  discussionsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  discussionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e0e0e0',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  discussionContent: {
    flex: 1,
  },
  discussionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  discussionMessage: {
    fontSize: 14,
    color: '#666',
  },
  discussionMeta: {
    alignItems: 'flex-end',
  },
  discussionTime: {
    fontSize: 12,
    color: '#00AA5B',
  },
  badgeContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#00AA5B',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  badgeText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: 'bold',
  },
});
