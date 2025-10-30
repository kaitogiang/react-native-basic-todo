import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

const randomColor = getRandomColor();

const MoreScreen = () => (
  <View style={[styles.container, {backgroundColor: randomColor}]}>
    <Text style={styles.text}>This is the More Screen!</Text>
    <Text style={styles.text}>Random Color: {randomColor}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default MoreScreen;
