import React from 'react';
import {ScrollView, Text, StyleSheet} from 'react-native';

function generateRandomWord(length) {
  let result = '';
  const characters = 'abcdefghijklmnopqrstuvwxyz';

  for (let i = 0; i < length; i++) {
    result += characters.charAt(
      Math.floor(Math.random() * characters.length),
    );
  }

  return result;
}

export default function Task36() {
  const words = [];

  for (let i = 0; i < 100; i++) {
    words.push(generateRandomWord(8));
  }

  return (
    <ScrollView style={styles.container}>
      {words.map((word, index) => (
        <Text key={index} style={styles.text}>
          {index + 1}. {word}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  text: {
    fontSize: 22,
    color: 'black',
    marginBottom: 15,
  },
});