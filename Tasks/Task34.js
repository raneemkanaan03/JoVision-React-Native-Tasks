import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';

function useCurrentTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return time;
}

export default function Task34() {
  const time = useCurrentTime();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Date: {time.toLocaleDateString()}
      </Text>

      <Text style={styles.text}>
        Time: {time.toLocaleTimeString()}
      </Text>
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
  text: {
    fontSize: 25,
    color: 'black',
    margin: 10,
  },
});