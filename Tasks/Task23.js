import React, {Component, useState} from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';

class MyClassPage extends Component {
  render() {
    return (
      <TextInput
        style={styles.input}
        placeholder="Enter your text"
        placeholderTextColor="gray"
        onChangeText={this.props.onTextChange}
      />
    );
  }
}

export default function Task23() {
  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>

      <MyClassPage onTextChange={setText} />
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
    marginBottom: 20,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 10,
    fontSize: 18,
    color: 'black',
  },
});