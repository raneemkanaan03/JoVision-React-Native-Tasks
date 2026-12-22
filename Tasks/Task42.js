import React from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

function Screen1({navigation}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Screen 1</Text>
      <Button title="Go to Screen 2" onPress={() => navigation.navigate('Screen 2')} />
      <Button title="Go to Screen 3" onPress={() => navigation.navigate('Screen 3')} />
      <Button title="Go to Screen 4" onPress={() => navigation.navigate('Screen 4')} />
    </View>
  );
}

function Screen2({navigation}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Screen 2</Text>
      <Button title="Go to Screen 1" onPress={() => navigation.navigate('Screen 1')} />
      <Button title="Go to Screen 3" onPress={() => navigation.navigate('Screen 3')} />
      <Button title="Go to Screen 4" onPress={() => navigation.navigate('Screen 4')} />
    </View>
  );
}

function Screen3({navigation}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Screen 3</Text>
      <Button title="Go to Screen 1" onPress={() => navigation.navigate('Screen 1')} />
      <Button title="Go to Screen 2" onPress={() => navigation.navigate('Screen 2')} />
      <Button title="Go to Screen 4" onPress={() => navigation.navigate('Screen 4')} />
    </View>
  );
}

function Screen4({navigation}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Screen 4</Text>
      <Button title="Go to Screen 1" onPress={() => navigation.navigate('Screen 1')} />
      <Button title="Go to Screen 2" onPress={() => navigation.navigate('Screen 2')} />
      <Button title="Go to Screen 3" onPress={() => navigation.navigate('Screen 3')} />
    </View>
  );
}

export default function Task42() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Screen 1" component={Screen1} />
        <Tab.Screen name="Screen 2" component={Screen2} />
        <Tab.Screen name="Screen 3" component={Screen3} />
        <Tab.Screen name="Screen 4" component={Screen4} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    gap: 15,
  },
  text: {
    fontSize: 25,
    color: 'black',
  },
});