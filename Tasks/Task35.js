import React, {useState, useEffect} from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Task35() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const savedData = await AsyncStorage.getItem('userData');

      if (savedData) {
        const data = JSON.parse(savedData);
        const time = Date.now() - new Date(data.timestamp).getTime();

        if (time >= 0 && time < 60000) {
          setName(data.name);
          setAge(data.age);
          setCountry(data.country);
        }
      }
    } catch (error) {
      Alert.alert('Error loading data');
    }
  }

  async function handleSubmit() {
    if (!name.trim() || !age.trim() || !country.trim()) {
      Alert.alert('Please fill all fields');
      return;
    }

    if (isNaN(Number(age)) || Number(age) <= 0) {
      Alert.alert('Please enter a valid age');
      return;
    }

    const data = {
      name: name,
      age: age,
      country: country,
      timestamp: new Date().toISOString(),
    };

    try {
      await AsyncStorage.setItem('userData', JSON.stringify(data));
      Alert.alert('Data saved');
    } catch (error) {
      Alert.alert('Error saving data');
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Country"
        value={country}
        onChangeText={setCountry}
      />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'white',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    color: 'black',
  },
});