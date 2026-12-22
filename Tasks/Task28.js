
import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';

export default function Task28() {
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

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose an Image</Text>

      <FlatList
        data={images}
        horizontal={true}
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
});
