
import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  Alert,
  Button,
  Modal,
  TextInput,
  StyleSheet,
} from 'react-native';

export default function Task29() {
  const [number, setNumber] = useState('');
  const [visible, setVisible] = useState(false);

  const listRef = useRef(null);

  const images = [
    require('../Resource/t1.webp'),
    require('../Resource/t2.webp'),
    require('../Resource/t3.jpg'),
    require('../Resource/t1.webp'),
    require('../Resource/t2.webp'),
    require('../Resource/t3.jpg'),
    require('../Resource/t1.webp'),
    require('../Resource/t2.webp'),
    require('../Resource/t3.jpg'),
    require('../Resource/t1.webp'),
  ];

  function goToImage() {
    const index = Number(number);

    if (number.trim() === '' || !Number.isInteger(index) ||
        index < 0 || index >= images.length) {
      Alert.alert('Error', 'Enter a number from 0 to 9');
      return;
    }

    setVisible(false);
    listRef.current.scrollToIndex({
      index: index,
      animated: true,
    });

    setNumber('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose an Image</Text>

      <Button
        title="Go to Image"
        onPress={() => setVisible(true)}
      />

      <FlatList
        ref={listRef}
        data={images}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item, index}) => (
          <Pressable
            onPress={() =>
              Alert.alert(
                'Image Selected',
                'You have selected image : ' + index,
              )
            }>
            <Image source={item} style={styles.image} />
          </Pressable>
        )}
      />

      <Modal visible={visible} transparent={true} animationType="slide">
        <View style={styles.modal}>
          <View style={styles.box}>
            <Text style={styles.title}>Enter Image Index</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter number from 0 to 9"
              keyboardType="numeric"
              value={number}
              onChangeText={setNumber}
            />

            <Button title="Submit" onPress={goToImage} />

            <Button
              title="Cancel"
              onPress={() => setVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
    color: 'black',
  },
  image: {
    width: 140,
    height: 140,
    marginHorizontal: 8,
    borderRadius: 10,
  },
  modal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  box: {
    width: '85%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginVertical: 15,
    color: 'black',
  },
});
