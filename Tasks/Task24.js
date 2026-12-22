import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

const MyFunctionPage = forwardRef((props, ref) => {
  const [text, setText] = useState('');

  useImperativeHandle(ref, () => ({
    updateText(value) {
      setText(value);
    },
  }));

  return <Text style={styles.text}>{text}</Text>;
});

export default function Task24() {
  const pageRef = useRef(null);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter your text"
        placeholderTextColor="gray"
        onChangeText={value =>
          pageRef.current?.updateText(value)
        }
      />

      <MyFunctionPage ref={pageRef} />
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