import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { addTodo, deleteTodo, getTodos, updateTodo } from '../api/todo'
import { Todo } from '../types'
import { queryClient } from '../lib/query-client'

const App = () => {
  const [changeText, setChangeText] = useState('New Todo')
  const { data = [] } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
  })

  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  new Map<string, string>()

  const { mutate: addTodoMutation } = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  const deleteTodoMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  function handleLongPress(item: Todo) {
    updateMutation.mutate({
      ...item,
      done: !item.done,
    })
  }

  function handleAddTodo() {
    addTodoMutation({
      id: Math.random(),
      note: changeText,
      done: false,
    })
  }

  function handleDeleteTodo(todo: Todo) {
    deleteTodoMutation.mutate(todo)
  }
  
  return (
    <View>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <Pressable onPress={() => handleLongPress(item)} onLongPress={() => handleDeleteTodo(item)}>
            <Text style={[styles.text, item.done && styles.done]}>
              {item.note}
            </Text>
          </Pressable>
        )}
      />
      <TextInput
          editable
          multiline
          numberOfLines={4}
          maxLength={40}
          onChangeText={text => setChangeText(text)}
          value={changeText}
          style={styles.textInput}
        />
        <Pressable style={{ backgroundColor: 'blue', padding: 10, margin: 12}} onPress={() => handleAddTodo()}> 
          <Text style={{color: '#fff', alignSelf: 'center'}}>Add</Text>
        </Pressable>

        <Text style={{ padding: 10, fontWeight: 'bold'}}>Usage example</Text>
        <Text style={{ paddingLeft: 10 }}>Press to mark done or undone</Text>
        <Text style={{ paddingLeft: 10 }}>Long press to delete</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  text: {
    fontSize: 25,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  done: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  textInput: {
    padding: 10,
    borderColor: '#000',
    borderWidth: 1,
    margin: 12,
  },
})