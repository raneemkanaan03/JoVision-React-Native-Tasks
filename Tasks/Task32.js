
import React, {useState} from 'react';
import {
  View,
  Image,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import Video from 'react-native-video';

export default function Task32() {
  const [play, setPlay] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.videoBox}>
        <Video
          source={require('../Resource/vidio.mp4')}
          style={styles.video}
          resizeMode="contain"
          paused={!play}
          onEnd={() => setPlay(false)}
        />

        {!play && (
          <Pressable
            style={styles.poster}
            onPress={() => setPlay(true)}>
            <Image
              source={require('../Resource/t3.jpg')}
              style={styles.image}
            />
            <Text style={styles.button}>▶ Play Video</Text>
          </Pressable>
        )}
      </View>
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
  videoBox: {
    width: '90%',
    height: 300,
    backgroundColor: 'black',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  poster: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  button: {
    color: 'white',
    backgroundColor: 'blue',
    padding: 12,
    borderRadius: 8,
  },
});
