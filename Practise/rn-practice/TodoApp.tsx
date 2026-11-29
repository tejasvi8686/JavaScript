import { StyleSheet, View, TextInput, Text, Button, FlatList } from 'react-native';
import React, { useState } from 'react';

type Todo = {
  id: string;
  text: string;
};

export default function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = () => {
    // Khaali (ya sirf spaces) ho to add mat karo
    if (text.trim() === "") return;

    const newTodo = { id: Date.now().toString(), text: text.trim() };
    setTodos(prev => [...prev, newTodo]);
    setText("");
  };
 
  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Enter your task"
        style={styles.input}
      />
      <Button title="Add" onPress={addTodo} />
      <Text>Total: {todos.length}</Text>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.todoText}>{item.text}</Text>
            <Button title="Delete" onPress={() => deleteTodo(item.id)} />
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No todos yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 80,
    paddingHorizontal: 16,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  todoText: {
    flex: 1,
    fontSize: 16,
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 24,
  },
});
