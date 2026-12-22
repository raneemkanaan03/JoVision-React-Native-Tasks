import React, {useState, createContext, useContext} from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';

const TextContext = createContext();

class MyClassPage extends React.Component {
  static contextType = TextContext;

  render() {
    return (
      <Text style={styles.text}>
        {this.context.text}
      </Text>
    );
  }
}

function MyFunctionPage() {
  const {setText} = useContext(TextContext);

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Enter text"
        onChangeText={setText}
      />

      <MyClassPage />
    </View>
  );
}

export default function Task38() {
  const [text, setText] = useState('');

  return (
    <TextContext.Provider value={{text, setText}}>
      <View style={styles.container}>
        <MyFunctionPage />
        <MyFunctionPage />
        <MyFunctionPage />
        <MyFunctionPage />
      </View>
    </TextContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: 'white',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    color: 'black',
  },
  text: {
    fontSize: 20,
    color: 'black',
    marginBottom: 20,
    marginTop: 5,
  },
});