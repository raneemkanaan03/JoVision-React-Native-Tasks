import React, {useState, useRef} from 'react';
import {View, Image, Pressable, StyleSheet} from 'react-native';
import Video from 'react-native-video';

export default function Task33() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(true);
  const [showPoster, setShowPoster] = useState(true);

  function handlePress() {
    setShowPoster(false);
    setPaused(!paused);
  }

  function handleEnd() {
    videoRef.current?.seek(0);
    setPaused(true);
    setShowPoster(true);
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.videoBox} onPress={handlePress}>
        <Video
          ref={videoRef}
          source={require('../Resource/vidio.mp4')}
          style={styles.video}
          paused={paused}
          controls={false}
          resizeMode="contain"
          onEnd={handleEnd}
        />

        {showPoster && (
          <Image
            source={require('../Resource/t3.jpg')}
            style={styles.poster}
          />
        )}
      </Pressable>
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
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
});