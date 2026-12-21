import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function Task18() {
  const [loading, setLoading] = useState(true);

  function finishLoading() {
    setLoading(false);
  }

  useEffect(function startLoading() {
    const timer = setTimeout(finishLoading, 5000);

    return function cleanup() {
      clearTimeout(timer);
    };
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <>
          <ActivityIndicator size="large" color="blue" />
          <Text style={styles.text}>Loading...</Text>
        </>
      ) : (
        <Text style={styles.text}>Raneem Kanaan</Text>
      )}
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
  text: {
    fontSize: 24,
    color: 'black',
    marginTop: 20,
  },
});