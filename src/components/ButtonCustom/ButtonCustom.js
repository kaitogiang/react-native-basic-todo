import {StyleSheet, TouchableHighlight, View} from 'react-native';
import {Colors} from '../../theme/Variable';

const ButtonCustom = ({onPress, children}) => {
  return (
    <TouchableHighlight onPress={onPress}>
      <View style={styles.roundedContainer}>
        <View style={styles.buttonRow}>{children}</View>
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  roundedContainer: {
    margin: 'auto',
    width: 'auto',
    height: 50,
    borderRadius: 8,
    textAlign: 'center',
    color: Colors.white,
    borderColor: Colors.white,
    backgroundColor: Colors.electricIndigo,
    display: 'flex',
    justifyContent: 'center',
  },
  textCenter: {
    textAlign: 'center',
    margin: 'auto',
    color: Colors.white,
    fontSize: 18,
  },
  buttonRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
});

export default ButtonCustom;
