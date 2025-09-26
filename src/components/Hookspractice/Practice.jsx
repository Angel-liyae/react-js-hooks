// export default Usereducer

  // This is for Usereducer in hooks concept

import React, { useReducer } from 'react';
import { Container, Typography, Button, Stack } from '@mui/material';

function Usereducer() {
  // 1️⃣ Initial state: empty todo list
  const initialState = [];

  // 2️⃣ Reducer function
  const reducer = (state, action) => {
    switch (action.type) {
      case "Add_todo":
        return [...state, action.payload]; // add new todo
      case "Toggle_todo":
        return state.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        );
      case "Delete_todo":
        return state.filter(todo => todo.id !== action.payload);
      default:
        return state;
    }
  };

  // 3️⃣ useReducer hook
  const [todos, dispatch] = useReducer(reducer, initialState);

  // 4️⃣ Function to generate new todo
  const addTodo = () => {
    const id = todos.length + 1;
    const text = `Todo ${id}`;
    dispatch({ type: "Add_todo", payload: { id, text, completed: false } });
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Todo List with useReducer
      </Typography>

      {/* Display Todos */}
      {todos.map(todo => (
        <Typography key={todo.id} sx={{ mt: 1 }}>
          {todo.text} - {todo.completed ? "✅ Done" : "❌ Pending"}
        </Typography>
      ))}

      <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
        {/* Add Todo */}
        <Button
          variant="contained"
          color="primary"
          onClick={addTodo}
        >
          Add Todo
        </Button>

        {/* Toggle first todo (example) */}
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => todos[0] && dispatch({ type: "Toggle_todo", payload: todos[0].id })}
        >
          Toggle First Todo
        </Button>

        {/* Delete first todo (example) */}
        <Button
          variant="outlined"
          color="error"
          onClick={() => todos[0] && dispatch({ type: "Delete_todo", payload: todos[0].id })}
        >
          Delete First Todo
        </Button>
      </Stack>
    </Container>
  );
}

export default Usereducer;
