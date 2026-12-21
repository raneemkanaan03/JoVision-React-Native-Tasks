import React, {useState, useEffect} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

function MyFunctionPage() {
  useEffect(() => {
    console.log('MyFunctionPage loaded');

    return () => {
      console.log('MyFunctionPage unloaded');
    };
  }, []);

  return (
    <Text style={styles.text}>
      Welcome to MyFunctionPage
    </Text>
  );
}

export default function Task21() {
  const [show, setShow] = useState(false);

  return (
    <View style={styles.container}>
      <Button
        title={show ? 'Hide' : 'Show'}
        onPress={() => setShow(!show)}
      />

      {show && <MyFunctionPage />}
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