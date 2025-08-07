import { useState } from "react";
import "./App.css";
import { Container, IconButton, List, ListItem, ListItemText, Paper, Typography } from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const handleTodo = () => {
    setTodos([...todos, todo]);
    setTodo("")
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((_,index)=> index !== id))
  };
  return (
    <Container maxWidth="sm" style={{ marginTop: "3rem" }}>
      <Paper elevation={3} style={{ padding: "2rem" }}>
         <Typography variant="h4" align="center" gutterBottom>
          Todo App
        </Typography>
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={handleTodo}>Add Todo</button>
      </div>
    <List>
          {todos.map((item, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <IconButton
                  edge="end"
                  color="error"
                  onClick={() => deleteTodo(index)}
                >
                  <DeleteIcon />
                </IconButton>
              }
            >
              <ListItemText primary={item} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
};

export default App;
