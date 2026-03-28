import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  SafeAreaView
} from 'react-native';
import { styles } from '../styles/RegisterPetStyles';

const RegisterPetScreen = () => {
  // Use independent states for each form field as requested
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');

  // Define disabled state for submit button
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

  // Validate form in real time using useEffect and dependencies
  useEffect(() => {
    // Check if at least name, species, breed, age, and weight have values
    if (
      name.trim().length > 0 && 
      species.trim().length > 0 && 
      breed.trim().length > 0 && 
      age.trim().length > 0 && 
      weight.trim().length > 0
    ) {
      setIsSubmitDisabled(false);
    } else {
      setIsSubmitDisabled(true);
    }
  }, [name, species, breed, age, weight]);

  const handleRegister = () => {
    // Display summary via Alert
    Alert.alert(
      "Resumen de Mascota",
      `Nombre: ${name}\nEspecie: ${species}\nRaza: ${breed}\nEdad: ${age} años\nPeso: ${weight} kg`,
      [{ text: "OK", onPress: () => handleClear() }]
    );
  };

  const handleClear = () => {
    // Reset all fields
    setName('');
    setSpecies('');
    setBreed('');
    setAge('');
    setWeight('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Registrar Mascota</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombre de la mascota</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej. Max"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Especie</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej. Perro"
              value={species}
              onChangeText={setSpecies}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Raza</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej. Golden Retriever"
              value={breed}
              onChangeText={setBreed}
            />
          </View>

          <View style={styles.rowGroup}>
            <View style={[styles.inputGroup, styles.halfInputGroup]}>
              <Text style={styles.label}>Edad (años)</Text>
              <TextInput
                style={styles.input}
                placeholder="Ej. 3"
                keyboardType="numeric"
                value={age}
                onChangeText={setAge}
              />
            </View>

            <View style={[styles.inputGroup, styles.halfInputGroup]}>
              <Text style={styles.label}>Peso (kg)</Text>
              <TextInput
                style={styles.input}
                placeholder="Ej. 12.5"
                keyboardType="numeric"
                value={weight}
                onChangeText={setWeight}
              />
            </View>
          </View>

          {isSubmitDisabled && (
            <Text style={styles.validationMsg}>Completa todos los campos para registrar.</Text>
          )}

          <View style={styles.buttonsContainer}>
            <TouchableOpacity 
              style={[styles.registerButton, isSubmitDisabled && styles.disabledButton]} 
              onPress={handleRegister}
              disabled={isSubmitDisabled}
            >
              <Text style={styles.buttonText}>Registrar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
              <Text style={styles.buttonText}>Limpiar</Text>
            </TouchableOpacity>
          </View>
          
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterPetScreen;
