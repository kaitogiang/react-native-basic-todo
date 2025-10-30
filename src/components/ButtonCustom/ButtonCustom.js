import {StyleSheet, Text, TouchableHighlight, View} from 'react-native';
import {Colors} from '../../theme/Variable';
import AddIcon from '../../assets/icon/create_todo_icon.svg';

const ButtonCustom = () => {
  return (
    <TouchableHighlight onPress={() => {}}>
      <View style={styles.roundedContainer}>
        <View style={styles.buttonRow}>
          <AddIcon />
          <Text style={styles.textCenter}>Create new task</Text>
        </View>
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
