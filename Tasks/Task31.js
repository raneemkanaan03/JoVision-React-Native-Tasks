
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

export default function Task31() {
  const [number, setNumber] = useState('');
  const [visible, setVisible] = useState(false);

  const [images, setImages] = useState([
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
  ]);

  const listRef = useRef(null);

  function goToImage() {
    const index = Number(number);

    if (
      number.trim() === '' ||
      !Number.isInteger(index) ||
      index < 0 ||
      index >= images.length
    ) {
      Alert.alert('Error', 'Enter a valid image index');
      return;
    }

    setVisible(false);

    listRef.current.scrollToIndex({
      index: index,
      animated: true,
    });

    setNumber('');
  }

  function deleteImage(index) {
    Alert.alert('Delete Image', 'Are you sure?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        onPress: () => {
          setImages(images.filter((item, i) => i !== index));
        },
      },
    ]);
  }

  function addImage(index) {
    const newImages = [...images];
    newImages.splice(index + 1, 0, images[index]);
    setImages(newImages);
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
          <View style={styles.imageBox}>
            <Pressable
              onPress={() =>
                Alert.alert(
                  'Image Selected',
                  'You have selected image : ' + index,
                )
              }>
              <Image source={item} style={styles.image} />
            </Pressable>

            <Pressable
              style={styles.add}
              onPress={() => addImage(index)}>
              <Text style={styles.iconText}>+</Text>
            </Pressable>

            <Pressable
              style={styles.delete}
              onPress={() => deleteImage(index)}>
              <Text style={styles.iconText}>X</Text>
            </Pressable>
          </View>
        )}
      />

      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.box}>
            <Text style={styles.title}>Enter Image Index</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter image number"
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
  imageBox: {
    position: 'relative',
    marginHorizontal: 8,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 10,
  },
  add: {
    position: 'absolute',
    left: 5,
    top: 5,
    backgroundColor: 'green',
    width: 25,
    height: 25,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  delete: {
    position: 'absolute',
    right: 5,
    top: 5,
    backgroundColor: 'red',
    width: 25,
    height: 25,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    color: 'white',
    fontWeight: 'bold',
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
