import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const EmptyList = () => (
  <View style={styles.container}>
    <Text style={styles.text}>Your todo list is empty!</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  text: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
  },
});

export default EmptyList;
