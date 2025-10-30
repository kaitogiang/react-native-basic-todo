import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

export default function CalendarScreen() {
  const [bgColor, setBgColor] = React.useState(getRandomColor());

  return (
    <View style={[styles.container, {backgroundColor: bgColor}]}>
      <Text style={styles.text}>Calendar Screen</Text>
      <Button
        title="Change Color"
        onPress={() => setBgColor(getRandomColor())}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
  },
});
