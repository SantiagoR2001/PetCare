import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { styles } from '../styles/PetListStyles';
import { MOCK_PETS } from '../data/mockPetsData';

const PetListScreen = ({ navigation }) => {
  const [pets, setPets] = useState([]);

  // Simulate an API call to load initial pets data
  useEffect(() => {
    // Empty array ensures it only runs once when component mounts
    setTimeout(() => {
      setPets(MOCK_PETS);
    }, 500);
  }, []);

  const handlePetPress = (pet) => {
    // Navigate and pass params to PetDetailScreen
    navigation.navigate('PetDetailScreen', { pet });
  };

  const renderPetCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handlePetPress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{item.icon}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.petName}>{item.name}</Text>
        <Text style={styles.petSpecies}>{item.species}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mis Mascotas</Text>
      <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        renderItem={renderPetCard}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.emptyText}>Cargando mascotas...</Text>}
      />
    </SafeAreaView>
  );
};

export default PetListScreen;
