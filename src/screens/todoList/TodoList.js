import React, {useState} from 'react';
import {Colors} from '../../theme/Variable';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';
// import TodoItem from '../components/TodoItem/TodoItem';
import ButtonCustom from '../../components/ButtonCustom/ButtonCustom';
import AddIcon from '../../assets/icon/create_todo_icon.svg';
import TodoItem from '../../components/TodoItem/TodoItem';
import CustomModal from '../../components/CustomModal/CustomModal';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [isShowModal, setShowModal] = useState(false);

  const addTodo = () => {
    if (text.trim()) {
      setTodos([...todos, {id: Date.now().toString(), text}]);
      setText('');
      console.log('Add todo');
    }
  };

  const removeTodo = id => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a todo"
          onChangeText={setText}
          defaultValue={text}
        />
        <Button title="Add" onPress={addTodo} />
      </View>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TodoItem title={item.text} onPress={console.log('Press the item')} />
        )}
      />
      <ButtonCustom onPress={() => setShowModal(true)}>
        <AddIcon />
        <Text style={[styles.textCenter, styles.whiteText]}>
          Create new task
        </Text>
      </ButtonCustom>
      {/* Modal to add the new todo */}
      <CustomModal
        title={'Create new task'}
        isShowModal={isShowModal}
        onClose={() => setShowModal(false)}>
        <View style={styles.inputFieldContainer}>
          <TextInput style={styles.inputField} placeholder="Enter your title" />
          <View style={styles.buttonRow}>
            <ButtonCustom
              isOutline={true}
              style={{flex: 1}}
              onPress={() => setShowModal(false)}>
              <Text>Cancel</Text>
            </ButtonCustom>
            <ButtonCustom
              style={{flex: 1}}
              onPress={() => console.log('Add todo')}>
              <Text>Add</Text>
            </ButtonCustom>
          </View>
        </View>
      </CustomModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, //Use flex: 1 to expand the rest of space
    padding: 24,
    backgroundColor: Colors.midnightBlue,
  },
  title: {fontSize: 32, fontWeight: 'bold', marginBottom: 16},
  inputRow: {flexDirection: 'row', marginBottom: 16},
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
    padding: 8,
    borderRadius: 4,
  },
  todoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  remove: {color: 'red', fontSize: 20},
  whiteText: {
    color: Colors.white,
    fontSize: 16,
  },
  inputFieldContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  inputField: {
    borderBottomColor: Colors.white,
    borderBottomWidth: 1,
    fontSize: 20,
    color: Colors.white,
  },
  buttonRow: {
    display: 'flex',
    flexDirection: 'row',
    gap: 10,
    height: 50,
  },
});
