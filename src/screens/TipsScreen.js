import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { styles } from '../styles/TipsStyles';
import { CARE_TIPS } from '../data/tipsData';

const TipsScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [tips] = useState(CARE_TIPS); 
  const [message, setMessage] = useState('');

  // Auto-rotating tips with cleanup
  useEffect(() => {
    const intervalId = setInterval(() => {
      // Logic to rotate 
      setCurrentIndex((prev) => (prev + 1) % tips.length);
    }, 5000); // 5 seconds interval

    // Cleanup: clear interval when component unmounts
    return () => clearInterval(intervalId);
  }, [tips.length]);

  // Update a message whenever the current tip changes
  useEffect(() => {
    const indicatorMsg = `Consejo ${currentIndex + 1} de ${tips.length}`;
    setMessage(indicatorMsg);
    // Footprint update inside console
    console.log(indicatorMsg);
  }, [currentIndex, tips.length]);

  const handleNextTip = () => {
    setCurrentIndex((prev) => (prev + 1) % tips.length);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Consejos de Cuidado</Text>
      
      <View style={styles.card}>
        <Text style={styles.tipText}>
          {tips[currentIndex]}
        </Text>
      </View>

      <View style={styles.indicatorContainer}>
        <Text style={styles.indicatorText}>{message}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleNextTip}>
        <Text style={styles.buttonText}>Siguiente Consejo</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default TipsScreen;
