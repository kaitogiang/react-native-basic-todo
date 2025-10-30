import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

// Function to generate a random color
const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

const Menu = () => {
  const [bgColor, setBgColor] = React.useState(getRandomColor());

  const handleChangeColor = () => {
    setBgColor(getRandomColor());
  };

  return (
    <View style={[styles.container, {backgroundColor: bgColor}]}>
      <Text style={styles.text}>Menu Screen</Text>
      <Button title="Change Color" onPress={handleChangeColor} />
    </View>
  );
};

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

export default Menu;
