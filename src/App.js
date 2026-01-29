import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterSort from './components/FilterSort';
import './App.css';

function App() {
  // 1. State Management (Day 3)
  // Initialize state from Local Storage (Day 4)
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('date-desc');

  // 2. Effects & Data Persistence (Day 4)
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // 3. CRUD Operations (Day 2 & 3)
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  // 4. Filtering and Sorting Logic (Day 5)
  const getProcessedTasks = () => {
    // Filter
    let filtered = tasks.filter(task => {
      if (filter === 'completed') return task.completed;
      if (filter === 'active') return !task.completed;
      return true;
    });

    // Sort
    return filtered.sort((a, b) => {
      if (sort === 'date-desc') return b.createdAt - a.createdAt;
      if (sort === 'date-asc') return a.createdAt - b.createdAt;
      if (sort === 'a-z') return a.text.localeCompare(b.text);
      return 0;
    });
  };

  return (
    <div className="app-container">
      <h1>Task Manager</h1>
      
      {/* Add Task */}
      <TaskForm addTask={addTask} />

      {/* Filter & Sort Controls */}
      <FilterSort 
        filter={filter} 
        setFilter={setFilter} 
        sort={sort} 
        setSort={setSort} 
      />

      {/* Task List Display */}
      <TaskList 
        tasks={getProcessedTasks()} 
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}

export default App;