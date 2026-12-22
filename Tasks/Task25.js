
import React, {Component, useRef} from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

class MyClassPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      text: '',
    };
  }

  updateText(value) {
    this.setState({text: value});
  }

  render() {
    return (
      <Text style={styles.text}>
        {this.state.text}
      </Text>
    );
  }
}

export default function Task25() {
  const pageRef = useRef(null);

  function handleTextChange(value) {
    pageRef.current.updateText(value);
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter your text"
        placeholderTextColor="gray"
        onChangeText={handleTextChange}
      />

      <MyClassPage ref={pageRef} />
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
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 10,
    fontSize: 18,
    color: 'black',
  },
  text: {
    fontSize: 24,
    color: 'black',
    marginTop: 20,
  },
});
