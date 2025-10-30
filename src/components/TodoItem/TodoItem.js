import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Colors} from '../../theme/Variable';
import TodoStatus from '../../constants/TodoStatus';
import {useState} from 'react';

const TodoItem = ({title, onPress, status = TodoStatus.pending}) => {
  const [isDone, setDone] = useState(false);

  return (
    <TouchableOpacity onPress={() => setDone(!isDone)}>
      <View style={styles.container}>
        <Text style={[isDone && styles.success]}>title</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    backgroundColor: Colors.deepPurple,
    padding: 10,
    marginBottom: 10,
  },
  success: {
    textDecorationLine: 'line-through',
    color: Colors.gray,
  },
});

export default TodoItem;
