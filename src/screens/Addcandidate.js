import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';



  export default function AddCandidate({ navigation }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [hobby, setHobby] = useState('');
  const [mentor, setMentor] = useState('');

 const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }

    try {
      const existingData = await AsyncStorage.getItem('candidates');
      const candidates = existingData ? JSON.parse(existingData) : [];

      const newCandidate = { name, age, hobby,mentor, score: 0 };
      candidates.push(newCandidate);

      await AsyncStorage.setItem('candidates', JSON.stringify(candidates));

      Alert.alert('Success', 'Candidate added successfully!');
      setName('');
      setAge('');
      setHobby('');
      setMentor('');

      // Optionally navigate to Child Progress page
      navigation.navigate('Dashboard');
    } catch (error) {
      console.error('Error saving candidate:', error);
      Alert.alert('Error', 'Something went wrong while saving.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>➕ Add Candidate</Text>

      <TextInput
        style={styles.input}
        placeholder="Name"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Age"
        placeholderTextColor="#888"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Hobby"
        placeholderTextColor="#888"
        value={hobby}
        onChangeText={setHobby}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Mentor"
        placeholderTextColor="#888"
        value={mentor}
        onChangeText={setMentor}
      />

      <Pressable
        onPress={handleSubmit}
        style={({ pressed }) => [
          styles.button,
          pressed && { transform: [{ scale: 0.97 }], backgroundColor: '#4169E1' },
        ]}
      >
        <Text style={styles.buttonText}>Add Candidate</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafc',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    color: '#333',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000',
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    elevation: 2,
  },
  button: {
    backgroundColor: '#4A90E2',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    elevation: 5,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
