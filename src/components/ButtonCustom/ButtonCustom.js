import {StyleSheet, TouchableHighlight, View} from 'react-native';
import {Colors} from '../../theme/Variable';

const ButtonCustom = ({onPress, children, isOutline = false, style}) => {
  return (
    <TouchableHighlight onPress={onPress} style={style}>
      <View style={[styles.roundedContainer, isOutline && styles.outline]}>
        <View style={styles.buttonRow}>{children}</View>
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  roundedContainer: {
    // width: '100%',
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
  outline: {
    backgroundColor: Colors.darkNavy,
    borderColor: Colors.electricIndigo,
    borderWidth: 1,
  },
});

export default ButtonCustom;
