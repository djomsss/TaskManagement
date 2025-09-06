import React, { useEffect, useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Button,
  Grid,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem('tasks_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks_v1', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const t = text.trim();
    if (!t) return;
    const newTask = { id: Date.now().toString(), text: t, completed: false };
    setTasks(prev => [newTask, ...prev]);
    setText('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') addTask();
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const removeTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const clearAll = () => {
    setTasks([]);
  };

  const pendingCount = tasks.filter(t => !t.completed).length;

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" component="h1" gutterBottom>
          Task Manager
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Add a new task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKey}
            size="small"
          />
          <IconButton color="primary" onClick={addTask} aria-label="add">
            <AddIcon />
          </IconButton>
        </Box>

        <List>
          {tasks.length === 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              No tasks yet — add one!
            </Typography>
          )}
          {tasks.map((task) => (
            <ListItem
              key={task.id}
              divider
              secondaryAction={
                <IconButton edge="end" aria-label="delete" onClick={() => removeTask(task.id)}>
                  <DeleteIcon />
                </IconButton>
              }
            >
              <ListItemIcon>
                <Checkbox
                  edge="start"
                  checked={task.completed}
                  tabIndex={-1}
                  onChange={() => toggleTask(task.id)}
                />
              </ListItemIcon>

              <ListItemText
                primary={task.text}
                sx={{
                  textDecoration: task.completed ? 'line-through' : 'none',
                  opacity: task.completed ? 0.6 : 1,
                }}
              />
            </ListItem>
          ))}
        </List>

        <Grid container justifyContent="space-between" alignItems="center" sx={{ mt: 2 }}>
          <Grid item>
            <Button onClick={clearAll} color="error" size="small" variant="outlined">
              Clear All
            </Button>
          </Grid>
          <Grid item>
            <Typography variant="caption">{pendingCount} pending</Typography>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}

export default App;
