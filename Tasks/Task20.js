import React, {Component, useState} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

class MyClassPage extends Component {
  componentDidMount() {
    console.log('MyClassPage loaded');
  }

  componentWillUnmount() {
    console.log('MyClassPage unloaded');
  }

  render() {
    return (
      <Text style={styles.text}>
        Welcome to MyClassPage
      </Text>
    );
  }
}

export default function Task20() {
  const [show, setShow] = useState(false);

  return (
    <View style={styles.container}>
      <Button
        title={show ? 'Hide' : 'Show'}
        onPress={() => setShow(!show)}
      />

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