
import React, {useState} from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Alert,
  Modal,
  ActivityIndicator,
} from 'react-native';

export default function Task26() {
  const [ip, setIp] = useState('');
  const [loading, setLoading] = useState(false);

  function getIP() {
    fetch('https://api.ipify.org/')
      .then(response => response.text())
      .then(setIp)
      .catch(showError);
  }

  function showError() {
    Alert.alert('Error', 'Could not get IP');
  }

  async function getIPBlocking() {
    setLoading(true);

    try {
      const response = await fetch('https://api.ipify.org/');
      const data = await response.text();
      setIp(data);
    } catch (error) {
      showError();
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Button title="Non-blocking" onPress={getIP} />

      <View style={styles.space} />

      <Button title="Blocking" onPress={getIPBlocking} />

      <Text style={styles.text}>{ip}</Text>

      <Modal visible={loading} transparent={true}>
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="blue" />
          <Text>Loading...</Text>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  space: {
    height: 20,
  },
  text: {
    fontSize: 24,
    color: 'black',
    marginTop: 20,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
});
