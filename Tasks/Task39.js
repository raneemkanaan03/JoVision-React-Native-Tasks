import React, {useState} from 'react';
import {View, TextInput, Button, StyleSheet} from 'react-native';
import {createStore} from 'redux';
import {Provider, useSelector, useDispatch} from 'react-redux';

function reducer(state = {text: ''}, action) {
  if (action.type === 'SET_TEXT') {
    return {text: action.payload};
  }

  return state;
}

const store = createStore(reducer);

function MyFunctionPage() {
  const savedText = useSelector(state => state.text);
  const [text, setText] = useState(savedText);
  const dispatch = useDispatch();

  function handleChange(value) {
    setText(value);
    dispatch({type: 'SET_TEXT', payload: value});
  }

  return (
    <TextInput
      style={styles.input}
      placeholder="Enter text"
      value={text}
      onChangeText={handleChange}
    />
  );
}

export default function Task39() {
  const [show, setShow] = useState(true);

  return (
    <Provider store={store}>
      <View style={styles.container}>
        {show && <MyFunctionPage />}

        <Button
          title={show ? 'Hide' : 'Show'}
          onPress={() => setShow(!show)}
        />
      </View>
    </Provider>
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
    marginBottom: 20,
    color: 'black',
  },
});