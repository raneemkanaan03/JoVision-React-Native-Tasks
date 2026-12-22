
import React, {useState} from 'react';
import {
  View,
  Image,
  Button,
  Alert,
  StyleSheet,
} from 'react-native';

export default function Task27() {
  const [image, setImage] = useState(
    require('../Resource/t1.webp'),
  );

  function chooseImage() {
    Alert.alert('Choose Image', 'Select an image', [
      {
        text: '1',
        onPress: () => setImage(require('../Resource/t1.webp')),
      },
      {
        text: '2',
        onPress: () => setImage(require('../Resource/t2.webp')),
      },
      {
        text: '3',
        onPress: () => setImage(require('../Resource/t3.jpg')),
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} />

      <Button title="Choose Image" onPress={chooseImage} />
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
  image: {
    width: 250,
    height: 250,
    resizeMode: 'cover',
    marginBottom: 30,
  },
});
