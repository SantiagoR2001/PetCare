import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { styles } from '../styles/PetDetailStyles';

const PetDetailScreen = ({ route, navigation }) => {
  // Destructure all parameters sent via route.params
  const { pet } = route.params;

  // Local states as requested
  const [isFavorite, setIsFavorite] = useState(false);
  const [visits, setVisits] = useState(0);

  // Update header title dynamically based on pet name when component mounts or pet changes
  useEffect(() => {
    navigation.setOptions({
      title: `Detalle: ${pet.name}`,
    });
    
    // Simulate a visit count increase when opening detail
    setVisits((prev) => prev + 1);
  }, [navigation, pet]);

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{pet.icon || '🐾'}</Text>
        </View>

        <Text style={styles.name}>
          {pet.name} {isFavorite ? '❤️' : ''}
        </Text>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Especie</Text>
            <Text style={styles.detailValue}>{pet.species}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Raza</Text>
            <Text style={styles.detailValue}>{pet.breed}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Edad</Text>
            <Text style={styles.detailValue}>{pet.age} años</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Peso</Text>
            <Text style={styles.detailValue}>{pet.weight} kg</Text>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <Text style={styles.backButtonText}>Volver</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.favoriteButton,
              isFavorite && { backgroundColor: '#FF9500' }
            ]}
            onPress={toggleFavorite}
          >
            <Text style={styles.favoriteButtonText}>
              {isFavorite ? 'Quitar Favorito' : 'Favorito'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.visitsText}>Vistas de perfil: {visits}</Text>
      </View>
    </SafeAreaView>
  );
};

export default PetDetailScreen;
