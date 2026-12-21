import React, {useState} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

export default function Task17() {
  const [show, setShow] = useState(false);

  function toggleName() {
    setShow(!show);
  }

  return (
    <View style={styles.container}>
      <Button
        title={show ? 'Hide' : 'Show'}
        onPress={toggleName}
      />

      {show && <Text style={styles.name}>Raneem Kanaan</Text>}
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
  name: {
    fontSize: 24,
    color: 'black',
    marginTop: 20,
  },
});