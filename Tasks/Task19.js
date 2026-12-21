import React, {Component, useState} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

class MyClassPage extends Component {
  render() {
    return (
      <Text style={styles.text}>
        Welcome to MyClassPage
      </Text>
    );
  }
}

export default function Task19() {
  const [show, setShow] = useState(false);

  function showPage() {
    setShow(true);
  }

  return (
    <View style={styles.container}>
      <Button title="Show" onPress={showPage} />

      {show && <MyClassPage />}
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
